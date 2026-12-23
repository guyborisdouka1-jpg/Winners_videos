/* L'Anglais du Voyageur — moteur de l'appli */
var $=function(i){return document.getElementById(i)},D=window.VOY,A=window.VOYA||{},app=$('app');
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function md(s){return esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}
var PR={};try{PR=JSON.parse(localStorage.getItem('wec_voy')||'{}')}catch(e){}
function save(){try{localStorage.setItem('wec_voy',JSON.stringify(PR))}catch(e){}}
/* ---------- audio ---------- */
var cur=null,RATE=PR.lent?0.72:1;
function setSlow(){var b=$('slow');if(b){b.classList.toggle('on',RATE<1);b.textContent=RATE<1?'🐢 Lent : oui':'🐢 Lent'}}
$('slow').onclick=function(){RATE=RATE<1?1:0.72;PR.lent=RATE<1;save();setSlow()};setSlow();
function play(t,v,cb){var n=A[v+'|'+t];if(cur){cur.pause();cur.onended=null}if(!n){cb&&cb();return}cur=new Audio('/appli/voyage/audio/'+n+'.mp3');cur.playbackRate=RATE;cur.onended=function(){cb&&cb()};cur.play().catch(function(){cb&&cb()})}
function playUrl(u){if(cur){cur.pause();cur.onended=null}cur=new Audio(u);cur.playbackRate=RATE;cur.play().catch(function(){})}
var VV='am_michael',VW='af_heart';
function sp(t,v){return '<button class="sp" data-t="'+esc(t)+'" data-v="'+v+'" aria-label="Écouter">▶</button>'}
document.addEventListener('click',function(e){var b=e.target.closest('.sp');if(b){e.stopPropagation();play(b.dataset.t,b.dataset.v)}});
/* ---------- micro ---------- */
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function words(t){return String(t||'').toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9' -]+/g,' ').replace(/\s+/g,' ').trim()}
function WMH(){var u=navigator.userAgent;if(/iphone|ipad|ipod/i.test(u))return 'Sur iPhone : Réglages › Safari › Micro › « Autoriser ».';if(/android/i.test(u))return 'Sur Android : touchez le cadenas 🔒 à côté de l\'adresse › Autorisations › Micro.';return 'Cadenas 🔒 à gauche de l\'adresse › Micro › Autoriser.'}
function mic(box,onDone){box.innerHTML='<button class="mgo">🎤 Répondre au micro</button><div class="say"></div><div class="inp"><input placeholder="…ou écrivez votre réponse en anglais"><button class="pill">OK</button></div>';
 var b=box.querySelector('.mgo'),say=box.querySelector('.say'),on=false,r=null,txt='';
 box.querySelector('.inp button').onclick=function(){var v=box.querySelector('input').value.trim();if(v)onDone(v)};
 box.querySelector('input').onkeydown=function(e){if(e.key==='Enter'){var v=this.value.trim();if(v)onDone(v)}};
 b.onclick=function(){if(on){on=false;b.classList.remove('rec');b.textContent='🎤 Recommencer';try{r.stop()}catch(e){}return}
  if(!SR){say.textContent='La correction vocale n\'est pas disponible sur ce navigateur : ouvrez la page avec Chrome (Android) ou Safari (iPhone), ou écrivez votre réponse.';return}
  if(cur)cur.pause();on=true;txt='';b.classList.add('rec');b.textContent='⏹️ J\'ai fini';say.textContent='… je vous écoute';var fin='',err='';
  r=new SR();r.lang='en-US';r.continuous=true;r.interimResults=true;
  r.onresult=function(e){var it='';for(var i=e.resultIndex;i<e.results.length;i++){if(e.results[i].isFinal)fin+=e.results[i][0].transcript+' ';else it+=e.results[i][0].transcript}txt=fin||it;say.textContent=(fin+it)||'…'};
  r.onerror=function(e){var m={'not-allowed':'Le micro est bloqué. '+WMH(),'audio-capture':'Aucun micro trouvé sur cet appareil.','network':'La correction vocale a besoin d\'Internet.'}[e.error];if(m){err=m;on=false}};
  r.onend=function(){if(on){try{r.start()}catch(e){}return}b.classList.remove('rec');b.textContent='🎤 Recommencer';var tt=txt.trim();if(err||!tt){say.textContent=err||'Je n\'ai rien entendu. Parlez plus fort, près du téléphone.';return}say.textContent='🗣️ « '+tt+' »';onDone(tt)};
  try{r.start()}catch(e){}}}
/* ---------- visa : adaptation des leçons existantes ---------- */
var VT={v1:'Comment se passe l\'entretien',v2:'Tourisme, famille ou affaires',v3:'Prouver que vous reviendrez',v4:'Qui paie votre voyage ?',v5:'Le visa étudiant',v6:'Simulation & erreurs à éviter'};
function visaStep(id){var L=((window.COURS||{}).visa||{}).lessons;if(!L)return null;var key=D.visa[id],l=L.filter(function(x){return x.id==key})[0];if(!l)return null;
 var LX=((window.LEXIQUE||{}).visa||{})[key]||[],XP=((window.LEXPLUS||{}).visa||{})[key]||{};
 var lines=[],sc=(l.listening&&l.listening.script)||'',re=/([A-Z][A-Za-z]*(?: [A-Z][A-Za-z]*)?):\s/g,m,last=null,pos=0,parts=[];
 while((m=re.exec(sc))){if(last)parts.push([last,sc.slice(pos,m.index).trim()]);last=m[1];pos=re.lastIndex}if(last)parts.push([last,sc.slice(pos).trim()]);
 parts.forEach(function(p){lines.push([/officer|agent|interviewer|consul/i.test(p[0])?'A':'V',p[1],'']) });
 var jeu=[];for(var i=0;i<lines.length-1;i++)if(lines[i][0]=='A'&&lines[i+1][0]=='V'&&/\?/.test(lines[i][1]))jeu.push({a:lines[i][1],fr:'Répondez à l\'agent consulaire (votre vraie situation, ou celle du modèle).',free:1,m:lines[i+1][1]});
 var quiz=(l.extra||[]).map(function(q){return{q:q[0],o:q[1],b:q[1].indexOf(q[2]),ex:q[3]}}).concat((l.tf||[]).map(function(t){return{q:'Vrai ou faux : « '+t[0]+' »',o:['Vrai','Faux'],b:t[1]?0:1,ex:t[2]}}));
 var cap=function(s){return s.charAt(0).toUpperCase()+s.slice(1)};
 return {titre:VT[id],ic:D.visaIc[id],visa:1,
  accroche:'Leçon tirée de notre cours « English for Visa Interviews ». À l\'ambassade, l\'entretien dure souvent 2 à 3 minutes : chaque réponse compte. Ici, vous préparez vos réponses et vous vous entraînez au micro.',
  objectif:(l.cando||[]).map(cap).join(' · '),
  lecon:[{h:'📖 À lire : '+(l.reading&&l.reading.title||''),reading:(l.reading&&l.reading.paras)||[]},
   {h:'La règle : '+((l.grammar&&l.grammar.focus)||''),html:(l.grammar&&l.grammar.rule)||''},
   {h:'Les pièges à éviter',p:(l.piege||[]).map(function(x){return '✘ '+x[0]+'  →  ✔ **'+x[1]+'** · '+x[2]})},
   {h:'L\'astuce du coach',p:[l.speakingNotes||'',l.speaking||'']}],
  voixA:'am_fenrir',avA:'🧑🏻‍💼',nA:'L\'agent consulaire',
  scene:{lieu:(l.listening&&l.listening.title)||'À l\'ambassade',full:l.audio?'/'+l.audio:'',l:lines},
  cles:(l.phrases||[]).concat((XP.s||[]).map(function(x){return[x[0],'',x[1]]})),
  lexique:LX.map(function(g){return{g:g.c+' · '+g.fr,m:g.it.map(function(w){return[w.t,w.p,w.m]})}}),
  phrases:(XP.x||[]).map(function(x){return[x[0],'',x[1]]}),
  jeu:jeu,quiz:quiz,jeuOk:'Entretien réussi !',cert:'Leçon visa validée !',bilan:(l.cando||[]).map(function(c){return 'Je sais '+c})}}
function step(id){return id.charAt(0)=='v'?visaStep(id):D[id]}
var ORDER=[];D.parties.forEach(function(p){ORDER=ORDER.concat(p.e)});
function num(id){return ORDER.indexOf(id)+1}
function meta(id){var E=step(id)||{};return E}
/* ---------- accueil ---------- */
function home(){var done=ORDER.filter(function(i){return PR[i]&&PR[i].fini}).length;
 app.innerHTML='<div class="hero"><img src="cover.jpg" alt="L\'Anglais du Voyageur"><div style="margin:18px 0 4px"><a class="cta" href="#'+(ORDER.filter(function(i){return !(PR[i]&&PR[i].fini)})[0]||'v1')+'">✈️ '+(done?'Continuer mon voyage':'Commencer mon voyage')+'</a></div>'+(done?'<p class="mut">'+done+' / '+ORDER.length+' étapes validées</p>':'')+'</div>'+
 '<div class="card"><div class="eyebrow">Pourquoi c\'est important</div><h1>L\'anglais change votre voyage.</h1><p>Partout dans le monde, à l\'ambassade, à l\'aéroport, à l\'immigration, à l\'hôtel, c\'est l\'anglais qu\'on vous parle. Avec quelques phrases justes, tout devient simple. Sans elles, chaque étape devient un stress.</p>'+
 '<div class="why"><div><b>🛂 Obtenir son visa</b>Répondre avec assurance à l\'agent consulaire.</div><div><b>🧾 Passer l\'immigration</b>Comprendre les questions et répondre calmement.</div><div><b>🚕 Ne pas payer trois fois le prix</b>Demander, vérifier, négocier.</div><div><b>⏱️ Gérer l\'imprévu</b>Vol retardé, bagage perdu, porte changée.</div></div></div>'+
 '<div class="fear"><h2>Le moment que tout le monde redoute…</h2><p>L\'agent vous pose une question. Vous ne comprenez pas. Il répète, plus vite. Derrière vous, la file attend.</p><p><b>Ce programme est fait pour que ça ne vous arrive jamais.</b> Vous allez entendre exactement ce qu\'on vous dira, et vous entraîner à répondre, avant le vrai jour.</p></div>'+
 '<div class="tiles"><a href="#sos">📱 Cartes SOS<span>Les phrases à montrer en cas de besoin</span></a><a class="g" href="#cert">🏅 Mon certificat<span>'+done+' / '+ORDER.length+' étapes validées</span></a></div>'+
 '<div class="card"><div class="eyebrow">Ce que vous allez vivre</div><h2>Votre voyage, comme si vous y étiez</h2>'+
 [['📖','La leçon du coach','Chaque situation expliquée en français, avec les phrases modèles et les pièges à éviter.'],['🎧','Des scènes réelles en audio','L\'ambassade, le comptoir, l\'immigration, le taxi, l\'hôtel : de vraies voix anglaises.'],['👂','Ce qu\'on va vous demander','Chaque question, sa traduction, et la bonne réponse.'],['🎤','Vous répondez au micro','L\'appli joue l\'agent, vous répondez, elle vous dit si vous êtes compris(e).'],['🗣️','La prononciation écrite en français','Pour dire chaque phrase correctement, même en débutant.'],['🏅','Un certificat à la fin','« Prêt(e) pour le voyage » : la preuve que vous savez vous débrouiller.']].map(function(f){return '<div class="feat"><i>'+f[0]+'</i><div><b>'+f[1]+'</b><div class="mut">'+f[2]+'</div></div></div>'}).join('')+'</div>'+
 '<div class="card"><div class="eyebrow">Votre parcours</div><h2>'+ORDER.length+' étapes, du visa au retour</h2><p class="mut">Une étape par jour, et vous êtes prêt(e) au décollage. Vous pouvez commencer par la partie dont vous avez besoin.</p>'+
 D.parties.map(function(p){return '<div class="part"><i>'+p.ic+'</i><div><b>'+esc(p.t)+'</b><span>'+esc(p.s)+'</span></div></div>'+p.e.map(function(id){var E=meta(id),d=PR[id]&&PR[id].fini,v=PR[id]&&PR[id].v;return '<a class="step'+(d?' done':v?' on':'')+'" href="#'+id+'"><div class="ic">'+(E.ic||'•')+'</div><div><b>'+num(id)+'. '+esc(E.titre)+'</b><div class="mut">'+esc((E.objectif||'').slice(0,90))+(E.objectif&&E.objectif.length>90?'…':'')+'</div></div><span class="tag">'+(d?'✔ Validé':v?'En cours':'Commencer')+'</span></a>'}).join('')}).join('')+'</div>'+
 '<div class="card"><div class="eyebrow">Comment l\'utiliser</div><h2>Le guide dans la poche, l\'appli pour pratiquer</h2><div class="how"><div><i>📘</i>Le guide PDF vous suit partout, même téléphone éteint.</div><div><i>📲</i>Scannez le QR de chaque étape…</div><div><i>🎧</i>…et vivez la scène ici, en audio, avec le micro.</div></div><p class="mut" style="margin-top:10px">💡 Le bouton <b>🐢 Lent</b>, en haut, ralentit tous les audios.</p></div>'+
 '<div class="foot">Winners\' English Center · Cocody Riviera Palmeraie · <a href="https://winnersenglishcenter.com">winnersenglishcenter.com</a></div>';window.scrollTo(0,0)}
/* ---------- étape ---------- */
var PARTS=[['📖','Leçon'],['🎧','Scène'],['👂','Questions'],['📚','Lexique'],['🎤','À vous'],['✅','Quiz'],['🏅','Bilan']];
function etape(id,p){var E=step(id);if(!E){home();return}p=+p||0;var P=PR[id]=PR[id]||{v:{}};P.v[p]=1;save();
 var h='<div class="sh"><div class="eyebrow">Étape '+num(id)+' · '+PARTS[p][1]+'</div><h1>'+E.ic+' '+esc(E.titre)+'</h1>'+(p==0?'<p>'+esc(E.accroche)+'</p><div class="obj">🎯 <b>Objectif :</b> '+esc(E.objectif)+'</div>':'')+'</div>'+
 '<div class="prog">'+PARTS.map(function(x,i){return '<button class="'+(i==p?'cur':P.v[i]?'ok':'')+'" data-p="'+i+'"><span>'+x[0]+'</span>'+x[1]+'</button>'}).join('')+'</div><div class="card" id="body"></div>'+
 '<div class="nav">'+(p>0?'<a class="cta l" href="#'+id+'/'+(p-1)+'">← Retour</a>':'<a class="cta l" href="#">← Parcours</a>')+(p<6?'<a class="cta n" href="#'+id+'/'+(p+1)+'">Suivant →</a>':'')+'</div>';
 app.innerHTML=h;app.querySelectorAll('.prog button').forEach(function(b){b.onclick=function(){location.hash=id+'/'+b.dataset.p}});
 var B=$('body');[lecon,scene,demande,lexique,jeu,quiz,bilan][p](E,B,P,id);window.scrollTo(0,0)}
function lecon(E,B){B.innerHTML='<h2>📖 La leçon du coach</h2><div class="lc">'+(E.lecon||[]).map(function(s){var h='<h3>'+esc(s.h)+'</h3>';
  if(s.reading)h+='<div class="reading">'+s.reading.map(function(x){return '<p>'+esc(x)+'</p>'}).join('')+'</div>';
  if(s.html)h+='<p>'+s.html+'</p>';
  (s.p||[]).forEach(function(x){if(!x)return;if(Array.isArray(x))h+='<div class="ex">'+sp(x[0],VV)+'<div><b>'+esc(x[0])+'</b><div class="mut">'+esc(x[1])+'</div></div></div>';else h+='<p>'+md(x)+'</p>'});return h}).join('')+'</div><p class="mut" style="margin-top:14px">👉 Maintenant, écoutez la scène pour entendre tout cela en situation réelle.</p>'}
function scene(E,B){var S=E.scene,VA=E.voixA||'af_bella',hasFr=S.l.some(function(l){return l[2]});
 B.innerHTML='<h2>🎧 Écoutez la scène</h2><p class="mut">📍 '+esc(S.lieu)+'. Écoutez d\'abord sans lire la traduction, puis réécoutez. Touchez une bulle pour la réentendre.</p><div class="tool"><button class="pill" id="pall">▶️ Écouter toute la scène</button>'+(hasFr?'<button class="pill" id="tfr">🙈 Cacher le français</button>':'')+'</div><div id="dl">'+
 S.l.map(function(l,i){return '<div class="line '+l[0]+'" data-i="'+i+'"><div class="av">'+(l[0]=='A'?(E.avA||'🧑🏻‍💼'):'🧑🏾')+'</div><div class="bub">'+esc(l[1])+(l[2]?'<small>'+esc(l[2])+'</small>':'')+'</div></div>'}).join('')+'</div><p class="mut">'+(E.avA||'')+' '+esc(E.nA||'')+' · 🧑🏾 Vous</p>';
 var L=B.querySelectorAll('.line');function pl(i,chain){L.forEach(function(x){x.classList.remove('play')});if(i>=S.l.length)return;L[i].classList.add('play');L[i].scrollIntoView({block:'center',behavior:'smooth'});play(S.l[i][1],S.l[i][0]=='A'?VA:VV,function(){if(chain)setTimeout(function(){pl(i+1,1)},450);else L[i].classList.remove('play')})}
 L.forEach(function(x){x.onclick=function(){pl(+x.dataset.i,0)}});$('pall').onclick=function(){pl(0,1)};if($('tfr'))$('tfr').onclick=function(){var d=$('dl');d.classList.toggle('hidefr');this.textContent=d.classList.contains('hidefr')?'👁️ Montrer le français':'🙈 Cacher le français'}}
function demande(E,B){var VA=E.voixA||'af_bella';
 if(E.cles){B.innerHTML='<h2>👂 Les phrases clés de l\'entretien</h2><p class="mut">Écoutez chaque phrase, puis répétez-la à voix haute jusqu\'à la dire sans lire.</p>'+E.cles.map(function(w){return '<div class="wrow">'+sp(w[0],VV)+'<div><b style="color:var(--n)">'+esc(w[0])+'</b>'+(w[1]?'<div class="pr">🗣️ '+esc(w[1])+'</div>':'')+'<div class="mut">'+esc(w[2])+'</div></div></div>'}).join('');return}
 B.innerHTML='<h2>👂 Ce qu\'on va vous demander</h2><p class="mut">Voici les questions que vous entendrez, et ce que vous répondez. Écoutez chaque question jusqu\'à la reconnaître sans lire.</p>'+
 E.questions.map(function(q){return '<div class="qa"><div class="q">'+sp(q.q,VA)+'<div>« '+esc(q.q)+' »<div class="mut" style="font-weight:400">'+esc(q.fr)+'</div></div></div><div class="r">'+sp(q.r,VV)+'<div><b>'+esc(q.r)+'</b> <span class="mut">· '+esc(q.rfr)+'</span><div class="pr">🗣️ '+esc(q.pr)+'</div></div></div><div class="tip">💡 '+esc(q.astuce)+'</div></div>'}).join('')}
function lexique(E,B){B.innerHTML='<h2>📚 Lexique</h2><p class="mut">Les mots à connaître, avec leur prononciation écrite en français. Touchez ▶ pour écouter, puis répétez à voix haute.</p>'+
 E.lexique.map(function(g){return '<h3>'+esc(g.g)+'</h3>'+g.m.map(function(w){return '<div class="wrow">'+sp(w[0],VW)+'<div><b style="color:var(--n)">'+esc(w[0])+'</b> <span class="pr">· '+esc(w[1])+'</span><div class="mut">'+esc(w[2])+'</div></div></div>'}).join('')}).join('')+
 (E.phrases&&E.phrases.length?'<h3>Phrases utiles</h3>'+E.phrases.map(function(w){return '<div class="wrow">'+sp(w[0],VV)+'<div><b style="color:var(--n)">'+esc(w[0])+'</b>'+(w[1]?'<div class="pr">🗣️ '+esc(w[1])+'</div>':'')+'<div class="mut">'+esc(w[2])+'</div></div></div>'}).join(''):'')}
function hit(j,t){if(j.free)return words(t).split(' ').length>=3;var s=' '+words(t)+' ';return j.k.every(function(g){return g.some(function(k){k=k.toLowerCase();return k.indexOf(' ')>-1?s.indexOf(k)>-1:s.indexOf(' '+k+' ')>-1})})}
function jeu(E,B,P){var i=0,sc=0,VA=E.voixA||'af_bella',J=E.jeu;
 function show(){if(i>=J.length){P.jeu=sc;P.jeuN=J.length;save();B.innerHTML='<div style="text-align:center"><div style="font-size:54px">🎉</div><h2>'+esc(E.jeuOk||'Bravo !')+'</h2><p>Vous avez répondu correctement à <b>'+sc+' / '+J.length+'</b> répliques.</p>'+(sc<J.length?'<p class="mut">Recommencez pour viser le sans-faute : c\'est en répétant qu\'on devient à l\'aise.</p>':'<p class="ok">Sans-faute ! Vous êtes prêt(e) pour la vraie situation.</p>')+'<button class="cta l" id="again">🔁 Recommencer</button></div>';$('again').onclick=function(){i=0;sc=0;show()};return}
  var j=J[i];B.innerHTML='<h2>🎤 À vous de jouer</h2><p class="mut">L\'appli joue '+esc((E.nA||'l\'agent').toLowerCase())+'. Écoutez, puis répondez au micro, comme en vrai. Réplique '+(i+1)+' / '+J.length+'</p><div class="role"><div class="ag">'+sp(j.a,VA)+'<span>'+(E.avA||'')+' <span id="agt">'+esc(j.a)+'</span></span></div><div class="mut" style="margin-top:6px">👉 '+esc(j.fr)+'</div><div class="tool" style="margin-top:8px"><button class="pill" id="hid">🙈 Mode difficile : cacher le texte</button></div><div id="mb"></div><div class="res" id="rs"></div></div>';
  setTimeout(function(){play(j.a,VA)},300);$('hid').onclick=function(){$('agt').textContent='• • • (écoutez)';this.remove()};
  mic($('mb'),function(t){var ok=hit(j,t);if(ok)sc++;$('rs').innerHTML='<p class="'+(ok?'ok':'ko')+'">'+(ok?(j.free?'✔️ Bien répondu ! Comparez avec le modèle :':'✔️ Parfait, on vous a compris(e) !'):(j.free?'✘ Répondez par une phrase complète (au moins 3 mots).':'✘ Pas tout à fait. Écoutez le modèle et réessayez.'))+'</p><div class="model">'+sp(j.m,VV)+'<b>'+esc(j.m)+'</b></div><div style="margin-top:10px">'+(ok?'':'<button class="pill" id="retry">🔁 Réessayer</button> ')+'<button class="cta n" id="nx" style="padding:10px 20px">'+(i+1<J.length?'Réplique suivante →':'Voir mon score →')+'</button></div>';
   $('nx').onclick=function(){i++;show()};if($('retry'))$('retry').onclick=show})}
 if(!J.length){B.innerHTML='<h2>🎤 À vous de jouer</h2><p>Relisez les phrases clés à voix haute.</p>';return}show()}
function quiz(E,B,P){var sc=0,n=0,Q=E.quiz;B.innerHTML='<h2>✅ Quiz</h2><p class="mut">'+Q.length+' questions pour vérifier que tout est bien en place.</p>'+Q.map(function(q,i){return '<div class="qa"><b>'+(i+1)+'. '+esc(q.q)+'</b>'+q.o.map(function(o,k){return '<button class="opt" data-q="'+i+'" data-k="'+k+'">'+esc(o)+'</button>'}).join('')+'<div class="tip" style="display:none"></div></div>'}).join('')+'<p id="qs" class="ok"></p>';
 B.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){var q=Q[b.dataset.q],box=b.parentNode;if(box.dataset.d)return;box.dataset.d=1;n++;var g=+b.dataset.k==q.b;if(g)sc++;b.classList.add(g?'g':'b');if(!g&&q.b>=0)box.querySelectorAll('.opt')[q.b].classList.add('g');if(q.ex){var t=box.querySelector('.tip');t.style.display='';t.textContent='💡 '+q.ex}if(n==Q.length){P.quiz=sc;P.quizN=n;save();$('qs').textContent='Score : '+sc+' / '+n+(sc==n?' 🎉 Excellent !':' · Revoyez la leçon et réessayez.')}}})}
function bilan(E,B,P,id){P.fini=1;save();var k=ORDER.indexOf(id),nx=ORDER[k+1],NE=nx?meta(nx):null;
 B.innerHTML='<h2>🏅 Ce que je sais faire maintenant</h2>'+E.bilan.map(function(t){return '<div class="chk"><span>✅</span>'+esc(t)+'</div>'}).join('')+
 '<div class="cert" style="margin-top:16px"><div class="eyebrow">Étape '+num(id)+' validée</div><div style="font-size:44px">'+E.ic+'</div><h2>'+esc(E.cert||'Étape validée !')+'</h2><p class="mut">À vous : '+(P.jeu!=null?P.jeu+' / '+P.jeuN:'à faire')+' · Quiz : '+(P.quiz!=null?P.quiz+' / '+P.quizN:'à faire')+'</p>'+(NE?'<p>Prochaine étape : <b>'+NE.ic+' '+esc(NE.titre)+'</b></p><a class="cta" href="#'+nx+'">Continuer →</a>':'<p><b>Vous avez terminé tout le parcours !</b></p><a class="cta" href="#cert">🏅 Voir mon certificat</a>')+'</div>'+
 '<div class="card" style="background:var(--n);color:#fff;margin-top:16px"><h2 style="color:var(--g)">Envie d\'aller plus loin ?</h2><p>Ce programme vous prépare au voyage. Pour vraiment parler anglais avec confiance, au travail, en voyage, dans la vie, rien ne remplace un vrai coach.</p><p>✅ Cours en présentiel à Cocody, en ligne, en entreprise ou à domicile<br>✅ Speaking Lab : parler avec aisance<br>✅ Anglais professionnel et entretiens d\'embauche</p><a class="cta" href="https://winnersenglishcenter.com">Découvrir nos programmes</a></div>'}
/* ---------- SOS ---------- */
function sos(){app.innerHTML='<div class="sh"><div class="eyebrow">À garder sous la main</div><h1>📱 Cartes SOS</h1><p>Touchez une carte pour l\'afficher en grand et la montrer à la personne en face. Touchez ▶ pour la faire écouter.</p></div><div class="sosg" style="margin-top:14px">'+
 D.sos.map(function(c,i){return '<div class="sosc" data-i="'+i+'"><i>'+c[0]+'</i><b>'+esc(c[1])+'</b><span>'+esc(c[2])+'</span></div>'}).join('')+'</div><div class="nav"><a class="cta l" href="#">← Parcours</a></div>';
 app.querySelectorAll('.sosc').forEach(function(x){x.onclick=function(){var c=D.sos[+x.dataset.i],d=document.createElement('div');d.className='big';d.innerHTML='<div style="font-size:60px">'+c[0]+'</div><b>'+esc(c[1])+'</b><p>'+esc(c[2])+'</p><div style="display:flex;gap:10px;margin-top:20px">'+sp(c[1],VV)+'<button class="cta n" id="cl">Fermer</button></div>';document.body.appendChild(d);play(c[1],VV);d.querySelector('#cl').onclick=function(){d.remove()}}});window.scrollTo(0,0)}
/* ---------- certificat ---------- */
function cert(){var V=ORDER.filter(function(i){return i.charAt(0)=='e'}),dv=V.filter(function(i){return PR[i]&&PR[i].fini}).length,vis=ORDER.filter(function(i){return i.charAt(0)=='v'&&PR[i]&&PR[i].fini}).length,ok=dv==V.length;
 var h='<div class="sh"><div class="eyebrow">Votre récompense</div><h1>🏅 Mon certificat</h1><p>Validez les '+V.length+' étapes du voyage (départ, sur place, retour) pour obtenir votre certificat « Prêt(e) pour le voyage ». Les 6 leçons visa ajoutent la mention « Entretien de visa ».</p></div>';
 if(!ok){h+='<div class="card"><h2>Encore un peu de route !</h2><p>Étapes du voyage validées : <b>'+dv+' / '+V.length+'</b><br>Leçons visa validées : <b>'+vis+' / 6</b></p>'+V.filter(function(i){return !(PR[i]&&PR[i].fini)}).map(function(i){var E=meta(i);return '<a class="step" href="#'+i+'"><div class="ic">'+E.ic+'</div><div><b>'+num(i)+'. '+esc(E.titre)+'</b></div><span class="tag">À faire</span></a>'}).join('')+'</div>'}
 else{h+='<div class="card noprint"><p>Écrivez votre nom tel que vous voulez le voir sur le certificat :</p><div class="inp"><input id="nm" value="'+esc(PR.nom||'')+'" placeholder="Votre prénom et nom"><button class="pill" id="go">Valider</button></div></div><div id="cz"></div>'}
 h+='<div class="nav"><a class="cta l" href="#">← Parcours</a></div>';app.innerHTML=h;
 function draw(){var n=PR.nom||'';$('cz').innerHTML=n?'<div class="certbig"><img src="/logo.png" style="width:70px" alt=""><div class="eyebrow">Winners\' English Center</div><h1>Certificat · Prêt(e) pour le voyage</h1><p>Ce certificat est décerné à</p><div class="nm">'+esc(n)+'</div><p>qui a validé les '+V.length+' étapes du programme<br><b>« L\'Anglais du Voyageur »</b>'+(vis==6?'<br>avec la mention <b>Entretien de visa</b>':'')+'.</p><p class="mut">Le '+new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})+' · Coach Winner, Guy Boris Douka</p></div><div class="tool noprint" style="justify-content:center;margin-top:12px"><button class="cta n" onclick="window.print()">🖨️ Imprimer / enregistrer en PDF</button></div>':''}
 if(ok){$('go').onclick=function(){PR.nom=$('nm').value.trim();save();draw()};draw()}window.scrollTo(0,0)}
function route(){if(cur)cur.pause();var h=location.hash.slice(1);if(!h){home();return}if(h=='sos'){sos();return}if(h=='cert'){cert();return}var m=h.split('/');etape(m[0],m[1])}
window.addEventListener('hashchange',route);route();
