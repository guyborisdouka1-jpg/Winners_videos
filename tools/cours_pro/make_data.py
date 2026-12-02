# Génère cours/pro/data.js (appli, espace élève) à partir de plan.json + lessons/*.json
import json,glob,os,sys
H=os.path.dirname(os.path.abspath(__file__));out_path=sys.argv[1]
plan=json.load(open(H+'/plan.json'));U={u['unit']:u for u in plan['units']}
out=[]
for f in sorted(glob.glob(H+'/lessons/L*.json')):
    d=json.load(open(f));u=U[d['unit']]
    out.append({"id":d['id'],"unit":d['unit'],"lesson":d['lesson'],"cefr":"","theme":u['en'],"cando":u['cando'],"title":d['title'],
     "audio":"cours/pro/audio/Unit%02d_Lesson%d.mp3"%(d['unit'],d['lesson']),"vocab":d['vocab'],"phrases":d['phrases'],
     "reading":{k:d['reading'][k] for k in ('title','paras','q','a')},"listening":{k:d['listening'][k] for k in ('title','script','q','a')},
     "grammar":{"focus":d['grammar']['focus'],"rule":d['grammar']['rule'],"items":d['grammar']['items']},
     "piege":d['piege'],"writing":d['writing'],"writingModel":d['writingModel']+"\n\nÀ vérifier : "+d['writingNotes'],
     "speaking":d['speaking'],"speakingNotes":d['speakingNotes'],"homework":d['homework'],"extra":d['extra'],"tf":d['tf'],"gaps":d['gaps']})
C={"id":"pro","nom":"Professional English","sous":"12 unités · 18 leçons · L'anglais pour réussir au travail","suivant":"supérieur (coaching ou prépa IELTS)","lessons":out}
open(out_path,'w').write("/* Cours Professional English (L'anglais pour réussir au travail) : généré à partir du manuel. */\nwindow.COURS=window.COURS||{};\nwindow.COURS[\"pro\"]="+json.dumps(C,ensure_ascii=False)+";\n")
print(len(out))
