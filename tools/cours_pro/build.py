# Build the Professional English Course Book (PDF) from plan.json + lessons/L*.json
import json, glob, base64, random, io, os, sys
import segno
from playwright.sync_api import sync_playwright
from pypdf import PdfWriter, PdfReader

H = os.path.dirname(os.path.abspath(__file__))
os.chdir(H)
plan = json.load(open('plan.json'))
L = [json.load(open(f)) for f in sorted(glob.glob('lessons/L*.json'))]
U = {u['unit']: u for u in plan['units']}
logo = 'data:image/png;base64,' + base64.b64encode(open('logo.png', 'rb').read()).decode()
SITE = 'https://winnersenglishcenter.com'
BOOK = 'Professional English Course Book'

import re
def me(c): return re.sub(r'\byour\b','my',re.sub(r'\byourself\b','myself',c))
def esc(s): return (s or '').replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
def qr(url, dark='#1B1C33'):
    b = io.BytesIO(); segno.make(url, error='m').save(b, kind='svg', scale=4, border=1, dark=dark)
    return 'data:image/svg+xml;base64,' + base64.b64encode(b.getvalue()).decode()
def audio_name(l): return f"Unit{l['unit']:02d}_Lesson{l['lesson']}.mp3"
def audio_url(l): return f"{SITE}/cours/pro/audio/{audio_name(l)}"

ICON = {1:'🤝',2:'📄',3:'💼',4:'📧',5:'📞',6:'🗣️',7:'🛎️',8:'📊',9:'🎤',10:'🤝',11:'🚀',12:'🏆'}
ICON[10] = '⚖️'
UCOL = {1:'#2F3480',2:'#7B3FB5',3:'#B83A35',4:'#2563A8',5:'#138A5E',6:'#D9771C',7:'#C8283A',8:'#4B4FD6',9:'#137A80',10:'#8A5A12',11:'#2F3480',12:'#B83A35'}
PARTS = {1:"Partie 1 — Décrocher le poste", 2:"Partie 2 — Bien travailler", 3:"Partie 3 — Évoluer"}
ACT = [('Vocabulary','#7B3FB5','🔤','15 min'),('Reading','#2563A8','📖','25 min'),('Listening','#138A5E','🎧','25 min'),
       ('Grammar','#4B4FD6','G','15 min'),('Writing','#D9771C','✍️','15 min'),('Speaking','#C8283A','🎙️','25 min'),('Homework — Video Assignment','#137A80','🎬','')]
NUM = ['One','Two','Three','Four','Five','Six','Seven']

def act_h(i, extra=''):
    n, c, ic, t = ACT[i]
    tt = f' ({t})' if t else ''
    return f'<h3 class="act" style="color:{c}"><span class="ic" style="background:{c}">{ic}</span>Activity {NUM[i]} — {n}{tt}{extra}</h3>'

CSS = open('book.css').read()

def page_wrap(body):
    return f'''<!doctype html><html lang="fr"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;700;800;900&family=Source+Serif+4:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet">
<style>{CSS}</style></head><body><div class="wm"><img src="{logo}"></div>{body}</body></html>'''

# ---------------------------------------------------------------- front matter
def front():
    h = f'''<section class="tp">
<img class="tplogo" src="{logo}"><div class="sch">WINNERS' ENGLISH CENTER</div><div class="loc">Language School — Cocody Riviera Palmeraie</div>
<div class="rule"></div><div class="ct">COURSE TITLE</div><div class="rule"></div>
<h1>PROFESSIONAL ENGLISH</h1><div class="red">L'anglais pour réussir au travail</div>
<p class="meta">3-month programme · 12 units · 18 lessons · 36 hours of instruction</p><p class="sb">Student's Course Book</p></section>'''
    h += '''<section class="pb"><h2 class="sec">NOS SERVICES</h2><p class="red b">Nos Prestations</p><ul class="arr">
<li>Formations en Anglais - Adultes, Adolescents, Enfants</li><li>Anglais professionnel et coaching de cadres</li><li>Préparation aux examens IELTS et TOEFL</li><li>Traduction de documents</li><li>Escorte bilingue</li><li>Service d'interprétariat</li></ul>
<h2 class="sec">NOS COURS</h2><ul class="arr"><li>Cours en présentiel</li><li>Cours en ligne</li><li>Cours en entreprise</li><li>Cours à domicile</li><li>Speaking Weekend, chaque samedi soir</li></ul>
<div class="coach"><b>Guy Boris Douka</b><br><i class="red">Coach Winner · CEO Winners' English Center</i><ul class="arr"><li>Formateur ESL</li><li>Traducteur</li><li>Interprète</li><li>Formateur en Bureautique</li></ul></div>'''
    h += f'''<div class="join"><img src="{logo}"><h3>REJOIGNEZ-NOUS</h3><p>Facebook : Winners' English Center<br>Email : winnersenglish04@gmail.com<br>TikTok : @winnersenglish<br>WhatsApp : +225 07 67 03 72 84<br>Tél : +225 01 41 81 70 78<br>Site : winnersenglishcenter.com</p></div></section>'''
    h += '''<section class="pb center"><h3 class="navy">COPYRIGHT &amp; MENTIONS LÉGALES</h3><p class="b">© Winners' English Center. Tous droits réservés.</p>
<p class="mu">Aucune partie de cette publication ne peut être reproduite, stockée dans un système de recherche ou transmise sous quelque forme que ce soit (électronique, mécanique, photocopie, enregistrement ou autre) sans l'autorisation écrite préalable de l'éditeur.</p>
<p class="mu">Ce manuel est destiné à un usage pédagogique strict dans le cadre des formations dispensées par Winners' English Center.</p></section>'''
    h += '''<section class="pb"><h2 class="sec">PRÉFACE</h2><p>Bienvenue chez Winners' English Center.</p>
<p>Ce manuel, <b>PROFESSIONAL ENGLISH</b>, a été conçu avec un seul objectif : vous rendre efficace en anglais au travail, rapidement. Pour réussir un entretien, écrire un email, prendre la parole en réunion ou être promu, vous n'avez pas besoin de parler comme un anglophone. Vous avez besoin de phrases claires, polies et justes, que vous pouvez utiliser dès demain.</p>
<p class="red b">Pourquoi choisir ce programme ?</p><ul>
<li><b>Utile dès le premier jour :</b> chaque leçon vous donne une « Boîte à phrases » prête à l'emploi et des modèles (emails, réponses d'entretien, prises de parole) que vous adaptez à votre situation.</li>
<li><b>Pensé pour les francophones :</b> consignes et grammaire expliquées en français, prononciation écrite « à la française », et les pièges que font les francophones, pour ne plus tomber dedans.</li>
<li><b>Une progression en trois étapes :</b> décrocher le poste, bien travailler, évoluer. Chaque unité correspond à une situation réelle de votre vie professionnelle.</li>
<li><b>La pratique active :</b> chaque leçon associe vocabulaire, lecture, écoute, grammaire, écriture, expression orale et un devoir vidéo.</li></ul>
<p class="navy b">Avec la rigueur du « Winner », vous ne serez plus spectateur des réunions en anglais : vous y prendrez la parole avec assurance. Vous n'apprenez pas seulement une langue ; vous ouvrez les portes de votre carrière.</p></section>'''
    h += '''<section class="pb"><h2 class="sec">IMPORTANT</h2>
<p>Ce programme s'adresse aux professionnels, étudiants et demandeurs d'emploi qui ont déjà des bases en anglais et qui veulent l'utiliser concrètement dans leur travail. Il a été construit selon l'approche actionnelle du Cadre Européen Commun de Référence pour les Langues (CECRL) : chaque leçon part d'une tâche réelle (se présenter, écrire un email, répondre au téléphone, négocier…).</p>
<p class="red b">Pourquoi cette méthode fonctionne</p><ul>
<li><b>Des phrases-modèles :</b> vous n'apprenez pas des règles abstraites, vous apprenez ce qu'il faut dire, au bon moment, avec le bon ton.</li>
<li><b>La simplicité avant tout :</b> une phrase simple et correcte vaut mieux qu'une phrase compliquée et fausse. Le manuel privilégie un anglais clair, compris partout dans le monde.</li>
<li><b>La confiance :</b> chaque unité se termine par « Ce que tu sais faire maintenant », pour mesurer vos progrès.</li></ul>
<p class="navy b">Objectifs généraux</p><p>À l'issue de ce programme, l'apprenant sera capable de :</p>
<p><b>1.</b> Se présenter, présenter son entreprise et réussir un entretien d'embauche en anglais.</p>
<p><b>2.</b> Communiquer au quotidien au travail : emails, téléphone, réunions, clients, chiffres.</p>
<p><b>3.</b> Présenter son travail, négocier simplement et défendre ses résultats pour évoluer.</p></section>'''
    # how it works
    h += '<section class="pb"><h2 class="sec">COMMENT FONCTIONNE CE MANUEL</h2><p>Le manuel compte 12 unités et 18 leçons de 2 heures, réparties en trois parties. Chaque leçon suit toujours le même parcours :</p><ul class="acts">'
    desc = ["les mots et expressions clés, à relier à leur traduction","un texte de travail avec des questions de compréhension",
            "un audio d'environ une minute (QR code dans la leçon) avec des questions","le point de grammaire utile au travail, expliqué en français",
            "un vrai document de travail à rédiger (email, CV, rapport…)","un jeu de rôle en binôme ou en groupe","une courte vidéo à enregistrer à la maison"]
    for i, d in enumerate(desc):
        n, c, ic, t = ACT[i]; h += f'<li style="color:{c}"><b>Activity {NUM[i]} — {n.split(" —")[0]} :</b> <span style="color:#1B1C33">{d}</span></li>'
    h += '''</ul><p>Et dans chaque leçon, trois rubriques pour être opérationnel :</p>
<div class="hbox gold"><b>💼 Boîte à phrases</b> — six phrases prêtes à l'emploi, avec leur prononciation « à la française » (la syllabe en MAJUSCULES est celle qu'on appuie).</div>
<div class="hbox red2"><b>⚠️ Les pièges des francophones</b> — les erreurs que font souvent les francophones, et la bonne version.</div>
<div class="hbox green"><b>✅ Ce que tu sais faire maintenant</b> — à la fin de chaque unité, pour mesurer vos progrès.</div>
<p class="mu i">Les audios sont disponibles en scannant le QR code de chaque activité Listening, et dans votre espace élève de l'appli Winners (winnersenglishcenter.com/appli/student). Les corrigés se trouvent à la fin du manuel. Devoirs vidéo : enregistrez-vous avec votre téléphone et envoyez la vidéo à votre coach avant la leçon suivante.</p></section>'''
    # table of contents
    h += '<section class="pb"><h2 class="sec">TABLE OF CONTENTS</h2><p>Vue d\'ensemble des 12 unités (18 leçons), à raison d\'environ 6 leçons par mois, soit 3 mois au total.</p>'
    for p in (1, 2, 3):
        h += f'<div class="parth">{PARTS[p]}</div><table class="toc"><tr><th>Unit</th><th>Thème</th><th>Lessons</th></tr>'
        for u in [u for u in plan['units'] if u['part'] == p]:
            ls = [l for l in L if l['unit'] == u['unit']]
            h += f'<tr><td class="c">{u["unit"]}</td><td><b>{esc(u["en"])}</b><br><span class="mu">{esc(u["fr"])}</span></td><td>' + '<br>'.join(f'<b>Lesson {l["n"]}</b> · {esc(l["title"])}' for l in ls) + '</td></tr>'
        h += '</table>'
    h += '</section>'
    # detailed programme
    h += '<section class="pb"><h2 class="sec">PROGRAMME DÉTAILLÉ — Leçons et objectifs</h2><p>Pour chaque unité, les leçons qui la composent et les objectifs visés.</p>'
    for u in plan['units']:
        ls = [l for l in L if l['unit'] == u['unit']]
        h += f'<div class="pg-u"><span class="uic" style="background:{UCOL[u["unit"]]}">{ICON[u["unit"]]}</span><div><b class="navy">UNIT {u["unit"]} — {esc(u["en"]).upper()}</b> <span class="mu">· {esc(u["fr"])}</span><br>' + \
             ' &nbsp; '.join(f'<i class="mu"><b>Lesson {l["n"]}:</b> {esc(l["title"])}</i>' for l in ls) + '<ul>' + ''.join(f'<li>{esc(c)}</li>' for c in u['cando']) + '</ul></div></div>'
    h += '</section>'
    # self-assessment
    h += '<section class="pb"><h2 class="sec">GRILLE D\'AUTO-ÉVALUATION</h2><p>À la fin de chaque unité, cochez « Acquis » si le point est bien compris, ou « À revoir » s\'il faut encore le pratiquer.</p><table class="grid"><tr><th>Unit</th><th>I can… <span style="font-weight:400">(je suis capable de…)</span></th><th>Acquis ✓</th><th>À revoir</th></tr>'
    for u in plan['units']:
        for c in u['cando']:
            h += f'<tr><td class="c b navy">{u["unit"]}</td><td>{esc(me(c))}</td><td class="c">☐</td><td class="c">☐</td></tr>'
    h += '</table></section>'
    return h

# ---------------------------------------------------------------- lessons
def vocab_html(l):
    r = random.Random(l['n'] * 7 + 3)
    fr = [v[1] for v in l['vocab']]; order = list(range(len(fr))); r.shuffle(order)
    letters = 'abcdefghijkl'
    key = {order[k]: letters[k] for k in range(len(order))}
    l['_key'] = ' · '.join(f'{i+1}{key[i]}' for i in range(len(fr)))
    rows = ''.join(f'<tr><td class="en">{i+1}. {esc(l["vocab"][i][0])}</td><td>{letters[k]}. {esc(fr[order[k]])}</td></tr>' for i, k in enumerate(range(len(fr))))
    blanks = ' '.join(f'{i+1}. ____' for i in range(len(fr)))
    return act_h(0) + '<p class="ins">Avant de commencer : essaie de deviner ! Relie chaque mot anglais à sa traduction française en écrivant la bonne lettre à côté de chaque numéro.</p>' + \
        f'<table class="voc">{rows}</table><p class="ans"><b><i>Tes réponses :</i></b> {blanks}</p>'

def phrases_html(l):
    return '<div class="box gold nb"><div class="bt">💼 Boîte à phrases — à utiliser dès demain</div><table class="ph">' + \
        ''.join(f'<tr><td><b>{esc(e)}</b><span class="pr">🔊 {esc(p)}</span></td><td class="fr">{esc(f)}</td></tr>' for e, p, f in l['phrases']) + '</table></div>'

def lesson_html(l):
    u = U[l['unit']]
    h = f'<section class="pb lesson"><div class="lbar">LESSON {l["n"]} — {esc(l["title"]).upper()} · 2 HOURS</div>'
    h += vocab_html(l) + phrases_html(l)
    rd = l['reading']
    h += act_h(1) + f'<div class="box blue"><div class="bt i">Reading Text: "{esc(rd["title"])}"</div>' + ''.join(f'<p>{esc(p)}</p>' for p in rd['paras']) + '</div>'
    h += '<p class="b">Comprehension questions:</p>' + ''.join(f'<p class="q"><b>{i+1}.</b> {esc(q)}</p>' for i, q in enumerate(rd['q']))
    h += '<p class="b">True or false? <span class="mu">(Vrai ou faux ?)</span></p>' + ''.join(f'<p class="q"><b>{i+1}.</b> {esc(t[0])} &nbsp; <span class="mu">[ T ] [ F ]</span></p>' for i, t in enumerate(l['tf']))
    ls = l['listening']
    h += '<div class="nb">' + act_h(2) + f'<div class="audio"><img src="{qr(audio_url(l))}"><div><b>🔊 Audio track: {audio_name(l)}</b><br><span class="mu">Scanne le QR code pour écouter l\'audio, ou retrouve-le dans ton espace élève de l\'appli Winners.</span><br><span class="mu">Speaker: {esc(ls["speaker"])}</span></div></div></div>'
    h += f'<div class="box green"><div class="bt i">Listening Script (audio transcript): "{esc(ls["title"])}"</div><p>{esc(ls["script"])}</p></div>'
    h += '<p class="b">Comprehension questions:</p>' + ''.join(f'<p class="q"><b>{i+1}.</b> {esc(q)}</p>' for i, q in enumerate(ls['q']))
    g = l['grammar']
    h += '<div class="nb">' + act_h(3) + f'<div class="box indigo"><div class="bt">📘 {esc(g["focus"])}</div><p>{g["rule"]}</p></div></div><p class="ins">Choose the correct answer. <span class="mu">(Entoure la bonne réponse.)</span></p><div class="gi">'
    h += ''.join(f'<div class="nb"><p class="q"><b>{i+1}.</b> {esc(s)}</p><p class="opt">' + ' '.join(f'[ {esc(o)} ]' for o in opts) + '</p></div>' for i, (s, opts, a) in enumerate(g['items']))
    h += '</div><div class="box red2 nb"><div class="bt">⚠️ Les pièges des francophones</div>' + ''.join(
        f'<p><span class="bad">❌ {esc(w)}</span><br><span class="good">✅ {esc(r)}</span><br><span class="ex">{esc(e)}</span></p>' for w, r, e in l['piege']) + '</div>'
    h += '<div class="nb">' + act_h(4) + f'<div class="box orange"><p>{esc(l["writing"])}</p></div><p class="b i mu">Your answer:</p><div class="lines"></div></div>'
    h += '<div class="nb">' + act_h(5) + f'<div class="box red"><p>{esc(l["speaking"])}</p></div></div>'
    h += '<div class="nb">' + act_h(6) + f'<p class="ins">À faire à la maison avant la prochaine leçon.</p><div class="box teal"><p>{esc(l["homework"])}</p></div></div>'
    last = max(x['n'] for x in L if x['unit'] == l['unit'])
    if l['n'] == last:
        h += f'<div class="box green nb can"><div class="bt">✅ Ce que tu sais faire maintenant — Unit {u["unit"]}</div><p>Coche ce que tu sais faire. Si un point n\'est pas encore acquis, relis la Boîte à phrases et refais les exercices dans l\'appli.</p>' + \
            ''.join(f'<p>☐ I can {esc(me(c))}.</p>' for c in u['cando']) + '</div>'
    return h + '</section>'

def unit_html(u):
    return f'''<div class="ubanner" style="--uc:{UCOL[u['unit']]}"><span class="uic big">{ICON[u['unit']]}</span><div><div class="up">{PARTS[u['part']].upper()}</div><div class="ut">UNIT {u['unit']}</div><div class="un">{esc(u['en']).upper()}</div><div class="uf">{esc(u['fr'])}</div></div></div>
<div class="box cream"><b class="navy">By the end of this unit, you will be able to:</b><ul>''' + ''.join(f'<li>{esc(c)}</li>' for c in u['cando']) + '</ul></div>'

def body_lessons():
    h = ''
    for u in plan['units']:
        ls = [l for l in L if l['unit'] == u['unit']]
        first = lesson_html(ls[0]).replace('<section class="pb lesson">', '<section class="pb lesson">' + unit_html(u), 1)
        h += first + ''.join(lesson_html(l) for l in ls[1:])
    return h

# ---------------------------------------------------------------- answer key
def key_html():
    h = '<section class="pb"><h2 class="sec">ANSWER KEY — CORRIGÉ</h2><p>Les réponses de toutes les activités, leçon par leçon. Pour Writing et Speaking : un modèle de réponse et les points que le coach vérifie.</p>'
    for l in L:
        h += f'<div class="kbar">LESSON {l["n"]} — {esc(l["title"]).upper()}</div>'
        h += f'<p class="kh" style="color:#7B3FB5">Vocabulary</p><p>{l["_key"]}</p><p class="mu sm">' + ' · '.join(f'{esc(e)} → {esc(f)}' for e, f in l['vocab']) + '</p>'
        h += '<p class="kh" style="color:#2563A8">Reading</p>' + ''.join(f'<p class="q"><b>{i+1}.</b> {esc(a)}</p>' for i, a in enumerate(l['reading']['a']))
        h += '<p class="q"><b>True / False :</b> ' + ' · '.join(f'{i+1}. {"T" if t[1] else "F"} ({esc(t[2])})' for i, t in enumerate(l['tf'])) + '</p>'
        h += '<p class="kh" style="color:#138A5E">Listening</p>' + ''.join(f'<p class="q"><b>{i+1}.</b> {esc(a)}</p>' for i, a in enumerate(l['listening']['a']))
        h += '<p class="kh" style="color:#4B4FD6">Grammar</p><p>' + ' · '.join(f'<b>{i+1}.</b> {esc(it[2])}' for i, it in enumerate(l['grammar']['items'])) + '</p>'
        h += f'<p class="kh" style="color:#D9771C">Writing — model answer</p><div class="model">{esc(l["writingModel"]).replace(chr(10), "<br>")}</div><p class="mu sm i">{esc(l["writingNotes"])}</p>'
        h += f'<p class="kh" style="color:#C8283A">Speaking — notes</p><p class="mu sm i">{esc(l["speakingNotes"])}</p>'
    return h + '</section>'

# ---------------------------------------------------------------- final pages
def final_html():
    Q = [('Notre site', SITE, 'winnersenglishcenter.com'), ('Test de niveau gratuit', SITE + '/appli/', 'L\'appli Winners'),
         ('WhatsApp', 'https://wa.me/2250767037284', '07 67 03 72 84'), ('Facebook', 'https://www.facebook.com/108178682182393', "Winners' English Center"),
         ('TikTok', 'https://www.tiktok.com/@winnersenglish', '@winnersenglish')]
    h = f'''<section class="pb fin"><div class="finhero"><img src="{logo}"><div><div class="k">🎓 BRAVO !</div><h2>Tu as terminé Professional English.</h2><p>Tu sais maintenant te présenter, réussir un entretien, écrire des emails, téléphoner, participer à une réunion, présenter ton travail et négocier en anglais. Ne t'arrête pas là : l'anglais se perd vite quand on ne le pratique pas.</p></div></div>
<h2 class="sec">PASSE À L'ÉTAPE SUIVANTE AVEC WINNERS' ENGLISH CENTER</h2><div class="svc">
<div><b>🎯 Préparation IELTS / TOEFL</b><span>Pour étudier ou travailler à l'étranger : méthode, tests blancs et corrections, avec l'appli Win IELTS Prep.</span></div>
<div><b>👔 Coaching de cadres</b><span>Des séances individuelles pour préparer une réunion, une présentation ou un entretien important.</span></div>
<div><b>🏢 Cours en entreprise</b><span>Nous formons vos équipes à l'anglais professionnel, dans vos locaux ou en ligne.</span></div>
<div><b>🗣️ Speaking Weekend</b><span>Chaque samedi soir : on parle, on débat, on pratique, pour garder ton anglais vivant.</span></div>
<div><b>📍 Présentiel, en ligne, à domicile</b><span>Au centre à Cocody Riviera Palmeraie, en ligne ou chez toi, selon ton emploi du temps.</span></div>
<div><b>📱 L'appli Winners</b><span>Ton espace élève : leçons, audios, exercices corrigés, et un test de niveau gratuit.</span></div></div>
<h2 class="sec">SCANNE ET RESTE CONNECTÉ</h2><div class="qrs">''' + ''.join(f'<div><img src="{qr(u)}"><b>{t}</b><span>{s}</span></div>' for t, u, s in Q) + '''</div>
<div class="join small"><p><b>WINNERS' ENGLISH CENTER</b> · Cocody Riviera Palmeraie<br>WhatsApp : +225 07 67 03 72 84 · Tél : +225 01 41 81 70 78 · Email : winnersenglish04@gmail.com</p></div></section>'''
    return h

# ---------------------------------------------------------------- covers
def cover():
    return f'''<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;700;800;900&display=swap" rel="stylesheet"><style>
@page{{size:A4;margin:0}}body{{margin:0;font-family:Montserrat,sans-serif}}
.cv{{width:210mm;height:297mm;position:relative;overflow:hidden;background:radial-gradient(circle at 80% 15%,#3d43a3 0,#2F3480 35%,#161a4d 100%);color:#fff}}
.st{{position:absolute;left:0;right:0;height:9mm}}.s1{{top:0;background:#B83A35}}.s2{{top:9mm;height:2.5mm;background:#F2B33D}}
.diag{{position:absolute;right:-40mm;top:60mm;width:150mm;height:150mm;border:18mm solid rgba(242,179,61,.10);border-radius:50%}}
.diag2{{position:absolute;left:-50mm;bottom:40mm;width:120mm;height:120mm;border:12mm solid rgba(184,58,53,.18);border-radius:50%}}
.lg{{position:absolute;top:24mm;left:50%;transform:translateX(-50%);width:44mm;height:44mm;border-radius:50%;background:#fff;padding:2mm;box-shadow:0 6mm 14mm rgba(0,0,0,.35)}}.lg img{{width:100%;border-radius:50%}}
.tt{{position:absolute;top:80mm;left:0;right:0;text-align:center}}
.tt .a{{font-weight:900;font-size:21pt;letter-spacing:6px;color:#F2B33D}}
.tt h1{{margin:3mm 0 0;font-weight:900;font-size:58pt;line-height:.95;letter-spacing:1px}}
.tt .b{{font-weight:800;font-size:25pt;letter-spacing:8px;margin-top:2mm}}
.tt .c{{display:inline-block;margin-top:9mm;background:#B83A35;padding:4mm 10mm;border-radius:20mm;font-weight:800;font-size:17pt}}
.pil{{position:absolute;top:178mm;left:18mm;right:18mm;display:grid;grid-template-columns:1fr 1fr 1fr;gap:6mm}}
.pil div{{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.25);border-radius:5mm;padding:6mm 3mm;text-align:center}}
.pil i{{font-style:normal;font-size:24pt;display:block}}.pil b{{display:block;margin-top:2mm;font-size:12.5pt}}.pil span{{font-size:9pt;opacity:.85}}
.sk{{position:absolute;top:224mm;left:0;right:0;text-align:center;font-size:12pt;letter-spacing:3px;color:#F2B33D;font-weight:700}}
.ft{{position:absolute;bottom:0;left:0;right:0;background:#fff;color:#1B1C33;padding:8mm 0 9mm;text-align:center;border-top:3mm solid #F2B33D}}
.ft b{{font-size:17pt;font-weight:900;color:#2F3480;letter-spacing:1px}}.ft span{{display:block;font-size:11pt;color:#B83A35;font-weight:700;margin-top:1mm}}
</style></head><body><div class="cv"><div class="st s1"></div><div class="st s2"></div><div class="diag"></div><div class="diag2"></div>
<div class="lg"><img src="{logo}"></div>
<div class="tt"><div class="a">MY</div><h1>PROFESSIONAL<br>ENGLISH</h1><div class="b">COURSE BOOK</div><div class="c">💼 L'anglais pour réussir au travail</div></div>
<div class="pil"><div><i>🎯</i><b>Décrocher le poste</b><span>CV · LinkedIn · Entretien</span></div><div><i>📧</i><b>Bien travailler</b><span>Emails · Téléphone · Réunions</span></div><div><i>🚀</i><b>Évoluer</b><span>Présenter · Négocier · Être promu</span></div></div>
<div class="sk">12 UNITS · 18 LESSONS · AUDIOS · ANSWER KEY</div>
<div class="ft"><b>WINNERS' ENGLISH CENTER</b><span>Apprendre. Comprendre. Réussir.</span></div></div></body></html>'''

def back():
    return f'''<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;700;800;900&display=swap" rel="stylesheet"><style>
@page{{size:A4;margin:0}}body{{margin:0;font-family:Montserrat,sans-serif}}
.cv{{width:210mm;height:297mm;position:relative;overflow:hidden;background:radial-gradient(circle at 20% 85%,#3d43a3 0,#2F3480 35%,#161a4d 100%);color:#fff;text-align:center}}
.s1{{position:absolute;bottom:0;left:0;right:0;height:9mm;background:#B83A35}}.s2{{position:absolute;bottom:9mm;left:0;right:0;height:2.5mm;background:#F2B33D}}
img.l{{width:40mm;border-radius:50%;background:#fff;padding:2mm;margin-top:45mm}}h2{{font-weight:900;font-size:22pt;margin:8mm 0 2mm}}
.sl{{color:#F2B33D;font-weight:800;font-size:15pt;letter-spacing:2px}}p{{font-size:11.5pt;line-height:1.6;max-width:150mm;margin:8mm auto}}
.q{{background:#fff;width:42mm;padding:3mm;border-radius:4mm;margin:6mm auto 2mm}}.q img{{width:100%}}
</style></head><body><div class="cv"><img class="l" src="{logo}"><h2>WINNERS' ENGLISH CENTER</h2><div class="sl">I speak English, and you?</div>
<p>Cours d'anglais pour adultes, adolescents et enfants · Anglais professionnel · Préparation IELTS et TOEFL · Speaking Weekend · Cours en présentiel, en ligne, en entreprise et à domicile.</p>
<div class="q"><img src="{qr(SITE, '#2F3480')}"></div><b>winnersenglishcenter.com</b>
<p>Cocody Riviera Palmeraie<br>WhatsApp : +225 07 67 03 72 84 · Tél : +225 01 41 81 70 78<br>winnersenglish04@gmail.com · Facebook : Winners' English Center · TikTok : @winnersenglish</p>
<div class="s2"></div><div class="s1"></div></div></body></html>'''

FOOT = f'<div style="width:100%;font-family:serif;font-size:8.5pt;color:#6b7080;text-align:center;margin:0 18mm;border-top:0.6px solid #2F3480;padding-top:2mm">Winners\' English Center · {BOOK} · Page <span class="pageNumber"></span> / <span class="totalPages"></span></div>'
HEAD = f'<div style="width:100%;font-family:serif;font-size:8.5pt;color:#6b7080;font-style:italic;text-align:right;margin:0 18mm">{BOOK} — L\'anglais pour réussir au travail</div>'

def main(out='Professional_English_CourseBook.pdf'):
    main_html = page_wrap(front() + body_lessons() + key_html() + final_html())
    open('book.html', 'w').write(main_html)
    open('cover.html', 'w').write(cover()); open('back.html', 'w').write(back())
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page()
        for name in ('cover', 'back'):
            pg.goto('file://' + os.path.abspath(name + '.html')); pg.wait_for_timeout(1500)
            pg.pdf(path=name + '.pdf', format='A4', print_background=True, prefer_css_page_size=True)
        pg.goto('file://' + os.path.abspath('book.html')); pg.wait_for_timeout(2500)
        pg.pdf(path='body.pdf', format='A4', print_background=True, display_header_footer=True, header_template=HEAD, footer_template=FOOT,
               margin={'top': '20mm', 'bottom': '18mm', 'left': '18mm', 'right': '18mm'})
        b.close()
    w = PdfWriter()
    for f in ('cover.pdf', 'body.pdf', 'back.pdf'):
        for pgx in PdfReader(f).pages: w.add_page(pgx)
    w.add_metadata({'/Title': "Professional English Course Book — Winners' English Center", '/Author': "Winners' English Center"})
    w.write(out)
    print('pages', len(PdfReader(out).pages))
    json.dump([{k: l[k] for k in ('n', '_key')} for l in L], open('keys.json', 'w'))

if __name__ == '__main__':
    main()
