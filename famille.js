/* Winners' English Center — Abonnement scolaire par cycle (Pack Famille) + code partenaire
   - Lit le code partenaire dans l'adresse (?c=WIN-012) et le garde sur le téléphone.
   - wecTarifs(id)            : carte des tarifs
   - wecFamille(id, options)  : formulaire d'inscription famille (prénoms, classes, écoles des enfants)
   Cycles : prescolaire (3-5 ans), primaire (CP1-CM2), secondaire (6e-Terminale, oral BEPC & BAC inclus) */
(function(){
  var INSCR=2000, MENS={1:1500,2:2500,3:3000};
  var MODS=[['autonome','📱 Seul avec l\'application','Leçons, audios, exercices corrigés par l\'appli, examens et attestations.'],['en ligne','💻 Avec un coach Winners\' en ligne','Cours en visio avec un coach + l\'application. Le coach corrige ses réponses et ses écrits.'],['cabinet','🏫 Avec un coach au centre (Cocody Riviera Palmeraie)','Cours au centre Winners\' + l\'application. Le coach corrige ses réponses et ses écrits.'],['domicile','🏠 Avec un coach à domicile','Un coach Winners\' vient à la maison + l\'application. Le coach corrige ses réponses et ses écrits.']];
  var CYC={prescolaire:{n:'🦜 Préscolaire',d:'3 à 5 ans'},primaire:{n:'🧒 Primaire',d:'CP1 à CM2'},secondaire:{n:'🏫 Secondaire',d:'6e à Terminale · oral BEPC & BAC inclus'}};
  var CLASSES=[['prescolaire',['Petite section (3 ans)','Moyenne section (4 ans)','Grande section (5 ans)']],['primaire',['CP1','CP2','CE1','CE2','CM1','CM2']],['secondaire',['6e','5e','4e','3e','2nde','1re','Terminale']]];
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}
  function cycleOf(cl){for(var i=0;i<CLASSES.length;i++)if(CLASSES[i][1].indexOf(cl)>=0)return CLASSES[i][0];return ''}
  function norm(c){c=String(c||'').toUpperCase().replace(/\s+/g,'');var m=c.match(/^WIN-?(\d{1,4})$/);return m?'WIN-'+('00'+m[1]).slice(-3):''}
  /* Code partenaire : adresse ?c=… puis mémoire du téléphone (60 jours) */
  try{var q=(location.search.match(/[?&]c=([^&#]+)/i)||[])[1];if(q&&norm(decodeURIComponent(q)))localStorage.setItem('wec_promo',JSON.stringify({c:norm(decodeURIComponent(q)),t:Date.now()}))}catch(e){}
  window.wecPromo=function(){try{var o=JSON.parse(localStorage.getItem('wec_promo')||'null');if(o&&o.c&&Date.now()-o.t<60*864e5)return o.c}catch(e){}return ''};
  window.wecMens=function(n){return MENS[Math.max(1,Math.min(3,n|0))]};
  window.wecAppareils=function(n){return Math.min(3*Math.max(1,n|0),5)};

  window.wecTarifs=function(id,opt){var el=document.getElementById(id);if(!el)return;opt=opt||{};
    el.innerHTML='<h2>💳 Tarifs</h2>'+
      '<p style="margin:0 0 8px">Un abonnement par <b>cycle</b> : votre enfant a <b>tout le cycle</b>, pas seulement sa classe. Un seul abonnement suffit pour <b>tous vos enfants du même cycle</b>.</p>'+
      ['prescolaire','primaire','secondaire'].map(function(k){return '<div class="tarif" style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #eee"><span><b>'+CYC[k].n+'</b><br><span class="muted">'+CYC[k].d+'</span></span><span style="white-space:nowrap;font-weight:800">1 500 F<small style="font-weight:400"> / mois</small></span></div>'}).join('')+
      '<p style="margin:10px 0 4px"><b>👨‍👩‍👧 Pack Famille</b> (enfants dans plusieurs cycles) : <b>2 cycles : 2 500 F / mois</b> · <b>3 cycles : 3 000 F / mois</b>.</p>'+
      '<p style="margin:4px 0"><b>Inscription : 2 000 F</b>, une seule fois pour toute la famille (le 1er mois est compris).</p>'+
      '<p class="muted" style="margin:6px 0 0">Tout est inclus : leçons, audios, exercices corrigés, examens et attestations. Utilisable sur 3 appareils (5 avec le Pack Famille). 🎁 Les 3 premières leçons sont gratuites pour essayer.</p>'};

  window.wecFamille=function(id,opt){var el=document.getElementById(id);if(!el)return;opt=opt||{};var C=window.CENTRE||{};
    var opts='<option value="">Sa classe…</option>'+CLASSES.map(function(g){return '<optgroup label="'+CYC[g[0]].n.replace(/^\S+ /,'')+'">'+g[1].map(function(c){return '<option>'+c+'</option>'}).join('')+'</optgroup>'}).join('');
    function row(i){return '<div class="kid" style="border:1px solid #e4e4ef;border-radius:12px;padding:10px;margin:8px 0"><b>Enfant '+(i+1)+'</b>'+(i?' <a href="#" class="krm" style="float:right;font-size:13px">Retirer</a>':'')+
      '<label>Prénom</label><input class="kp" autocomplete="off"><label>Classe</label><select class="kc">'+opts+'</select><label>École</label><input class="ke" placeholder="Nom de son école"></div>'}
    var pc=wecPromo();
    el.innerHTML='<h2 id="inscription">🎓 Inscrire mon enfant</h2>'+
      '<p class="muted" style="margin-top:0">Ajoutez chaque enfant avec sa classe : le prix se calcule tout seul. L’équipe Winners’ vous envoie ensuite le code d\'accès.</p>'+
      '<div style="display:flex;gap:8px"><div style="flex:1"><label>Votre prénom</label><input id="fpp" autocomplete="given-name"></div><div style="flex:1"><label>Votre nom</label><input id="fp" autocomplete="family-name"></div></div>'+
      '<label>Votre numéro WhatsApp</label><input id="ft" type="tel" autocomplete="tel" placeholder="07 00 00 00 00">'+
      '<label>Votre email <span class="muted">(facultatif)</span></label><input id="fm" type="email" autocomplete="email" placeholder="nom@exemple.com">'+
      '<label>Votre commune</label><input id="fc" placeholder="Cocody, Riviera…">'+
      '<div id="kids">'+row(0)+'</div><button type="button" class="btn b-g" id="kadd" style="margin-top:4px">➕ Ajouter un autre enfant</button>'+
      '<label>Comment votre enfant va-t-il apprendre ?</label><div id="fmod" style="display:grid;gap:6px">'+MODS.map(function(m,i){return '<label style="display:flex;gap:8px;align-items:flex-start;font-weight:400;border:1.5px solid #e4e4ef;border-radius:12px;padding:10px"><input type="radio" name="fmod" value="'+m[0]+'"'+(i?'':' checked')+' style="width:auto;margin-top:4px"><span><b>'+m[1]+'</b><br><span class="muted">'+m[2]+'</span></span></label>'}).join('')+'</div>'+
      '<label>Comment avez-vous connu Winners\' ? <span class="muted">(facultatif)</span></label><select id="fsrc"><option value="">Choisir…</option><option>Flyer du professeur</option><option>Flyer trouvé</option><option>Facebook</option><option>TikTok</option><option>Un ami / la famille</option><option>Autre</option></select>'+
      '<label>🎟️ Code promo <span class="muted">(écrit sur votre flyer, facultatif)</span></label><input id="fx" value="'+esc(pc)+'" placeholder="Ex. WIN-007" style="text-transform:uppercase;border:2px solid #F2B33D">'+
      '<div id="fsum" style="background:#F4F5FF;border-radius:12px;padding:10px 12px;margin:12px 0"></div>'+
      '<label style="display:flex;gap:8px;align-items:flex-start;font-weight:400"><input type="checkbox" id="fok" style="width:auto;margin-top:4px"><span>J\'ai compris que l\'accès est réservé aux enfants déclarés de mon foyer. En cas de partage du code avec une autre famille, le code est suspendu sans remboursement.</span></label>'+
      '<p class="err" id="fe" style="color:#B83A35"></p><button type="button" class="btn b-d" id="fgo">Inscrire mon enfant</button>';
    var K=el.querySelector('#kids');
    function kids(){return [].map.call(K.querySelectorAll('.kid'),function(d){return {prenom:d.querySelector('.kp').value.trim(),classe:d.querySelector('.kc').value,ecole:d.querySelector('.ke').value.trim()}})}
    function calc(){var ks=kids(),cy=[];ks.forEach(function(k){var c=cycleOf(k.classe);if(c&&cy.indexOf(c)<0)cy.push(c)});cy.sort(function(a,b){return Object.keys(CYC).indexOf(a)-Object.keys(CYC).indexOf(b)});return {ks:ks,cy:cy,m:cy.length?MENS[cy.length]:0}}
    function mod(){var x=el.querySelector('input[name=fmod]:checked');return x?x.value:'autonome'}
    function sum(){var r=calc(),s=el.querySelector('#fsum');if(r.cy.length&&mod()!=='autonome'){s.innerHTML='<b>Votre formule : '+r.cy.map(function(c){return CYC[c].n}).join(' + ')+' · avec un coach ('+esc(mod())+')</b><br>L\'application est comprise. L’équipe Winners’ vous contacte pour fixer les horaires et vous donner le tarif des cours avec coach.';return}
      s.innerHTML=r.cy.length?'<b>Votre formule : '+r.cy.map(function(c){return CYC[c].n}).join(' + ')+'</b><br>Inscription : <b>2 000 F</b> (1er mois compris), puis <b>'+fmt(r.m)+' F par mois</b>.<br><span class="muted">'+wecAppareils(r.cy.length)+' appareils · '+(r.cy.length>1?'Pack Famille':'tous vos enfants du même cycle')+'</span>':'<span class="muted">Choisissez la classe de votre enfant pour voir le prix.</span>'}
    K.addEventListener('change',sum);el.querySelector('#fmod').addEventListener('change',sum);
    K.addEventListener('click',function(e){if(e.target.classList.contains('krm')){e.preventDefault();e.target.closest('.kid').remove();sum()}});
    el.querySelector('#kadd').onclick=function(){if(K.querySelectorAll('.kid').length>=6)return;K.insertAdjacentHTML('beforeend',row(K.querySelectorAll('.kid').length));sum()};
    if(opt.classe){var s0=K.querySelector('.kc');s0.value=opt.classe}
    sum();
    el.querySelector('#fgo').onclick=function(){var e=el.querySelector('#fe'),b=this;e.textContent='';
      var pp=el.querySelector('#fpp').value.trim(),pn=el.querySelector('#fp').value.trim(),p=(pp+' '+pn).trim(),hs=el.querySelector('#fsrc').value,t=el.querySelector('#ft').value.trim(),m=el.querySelector('#fm').value.trim(),cm=el.querySelector('#fc').value.trim(),x=norm(el.querySelector('#fx').value),r=calc();
      if(!pp||!pn||t.replace(/\D/g,'').length<8){e.textContent='Écrivez votre prénom, votre nom et votre numéro WhatsApp.';return}
      if(m&&!/^\S+@\S+\.\S+$/.test(m)){e.textContent='L\'email ne semble pas correct.';return}
      if(!r.ks.length||r.ks.some(function(k){return !k.prenom||!k.classe})){e.textContent='Pour chaque enfant, écrivez son prénom et choisissez sa classe.';return}
      if(el.querySelector('#fx').value.trim()&&!x){e.textContent='Le code promo doit ressembler à WIN-012. Laissez vide si vous n\'en avez pas.';return}
      if(!el.querySelector('#fok').checked){e.textContent='Cochez la case pour accepter la règle d\'accès.';return}
      b.disabled=true;b.textContent='⏳ Envoi…';
      var md=mod(),formule=r.cy.map(function(c){return CYC[c].n.replace(/^\S+ /,'')}).join(' + ')+(md==='autonome'?' · seul avec l\'appli':' · avec coach ('+md+')');
      var d={type:'parent',parent:p,prenom:pp,nom:pn,connu:hs,tel:t,email:m,commune:cm,
        enfant:r.ks.map(function(k){return k.prenom+' ('+k.classe+(k.ecole?' · '+k.ecole:'')+')'}).join(', '),
        age:r.ks.map(function(k){return k.classe}).join(', '),
        source:(opt.src||'famille')+(x?' | code:'+x:'')+(hs?' | connu: '+hs:'')+' | '+formule+' | '+r.m+' F/mois',
        code_partenaire:x,modalite:md,suivi:md!=='autonome',cycles:r.cy,enfants:r.ks,formule:formule,mensualite:r.m,inscription:INSCR,appareils:wecAppareils(r.cy.length)};
      var fini=false;function done(){if(fini)return;fini=true;
        try{window.fbq&&fbq('track','Lead',{content_name:opt.src||'famille'})}catch(z){}
        var ess=r.cy[0]==='prescolaire'?'/appli/kids/?decouverte':r.cy[0]==='primaire'?'/appli/ecole/#g/p':'/appli/ecole/#g/c';
        el.innerHTML='<h2>🎉 Merci '+esc(p.split(' ')[0])+' !</h2><p>Votre inscription est bien enregistrée : <b>'+esc(formule)+'</b> pour '+r.ks.map(function(k){return esc(k.prenom)}).join(', ')+'.</p>'+(md==='autonome'?'<p>L’équipe Winners’ vous envoie le code d\'accès sur WhatsApp dès réception du paiement.</p>':'<p>L’équipe Winners’ vous appelle sur WhatsApp pour fixer les horaires des cours avec le coach et vous donner le tarif. Le code de l\'application vous est envoyé ensuite.</p>')+
          (md==='autonome'&&window.wecPay?wecPay(INSCR,'Inscription '+formule,'Inscription 2 000 F (1er mois compris). Ensuite '+fmt(r.m)+' F par mois.'):'')+
          '<a class="btn b-g" href="'+ess+'" style="text-decoration:none">🎁 Essayer les 3 leçons gratuites en attendant</a>'+(opt.apres||'');
        try{el.scrollIntoView({behavior:'smooth'})}catch(z){}}
      var j=C.suiviURL?fetch(C.suiviURL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)}).catch(function(){}):Promise.resolve();
      Promise.race([j,new Promise(function(ok){setTimeout(ok,1500)})]).then(done)};
  };
})();
