/* Winners : « Utiliser sans internet » — garde sur l'appareil les audios, vidéos et PDF d'un programme. */
(function(){
  var MEDIA='wec-media';
  function abs(u){return new URL(u,document.baseURI).href}
  function ok(){return 'caches' in window&&'serviceWorker' in navigator}
  window.wecOfflineCard=function(id,titre){
    if(!ok())return '';
    return '<div class="card" id="'+id+'" style="border:2px dashed #2F3480"><h3 style="margin:0 0 6px">📥 Utiliser sans internet</h3><p class="muted" style="margin:0 0 8px">'+(titre||'Téléchargez une fois les audios, les vidéos et les PDF : ensuite, l\'appli marche même sans connexion, sur téléphone comme sur ordinateur.')+'</p><div class="wof-bar" style="height:10px;background:#ECEDF8;border-radius:6px;overflow:hidden"><i style="display:block;height:100%;width:0;background:#1f9d55;transition:width .3s"></i></div><p class="wof-t muted" style="margin:6px 0 0">Vérification…</p><button class="btn b-d wof-b" style="margin-top:8px">📥 Tout télécharger pour le hors-ligne</button></div>';
  };
  window.wecOfflineWire=function(id,files){
    var box=document.getElementById(id);if(!box||!ok())return;
    files=files.filter(Boolean).map(abs).filter(function(u,i,a){return a.indexOf(u)===i});
    var bar=box.querySelector('.wof-bar i'),t=box.querySelector('.wof-t'),b=box.querySelector('.wof-b'),busy=false;
    function show(n){var pc=Math.round(100*n/files.length);bar.style.width=pc+'%';
      if(n>=files.length){t.innerHTML='✅ <b>Prêt hors ligne</b> : '+files.length+' fichiers gardés sur cet appareil.';b.textContent='🔄 Mettre à jour';}
      else t.textContent=n+' / '+files.length+' fichiers déjà sur cet appareil.'}
    caches.open(MEDIA).then(function(c){return Promise.all(files.map(function(u){return c.match(u)}))}).then(function(r){show(r.filter(Boolean).length)});
    b.onclick=function(){if(busy)return;if(!navigator.onLine){t.textContent='Connectez-vous à internet pour télécharger, puis vous pourrez couper la connexion.';return}
      var upd=b.textContent.indexOf('jour')>=0;busy=true;b.disabled=true;b.textContent='⏳ Téléchargement…';try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
      caches.open(MEDIA).then(function(c){var i=0,done=0,fail=0;
        function next(){if(i>=files.length)return Promise.resolve();var u=files[i++];
          return c.match(u).then(function(h){if(h&&!upd)return;return fetch(u,{cache:'reload'}).then(function(res){if(res.ok&&res.status===200)return c.put(u,res);fail++})}).catch(function(){fail++}).then(function(){done++;show(done-fail);t.textContent='Téléchargement : '+done+' / '+files.length+'…';return next()})}
        return Promise.all([next(),next(),next()]).then(function(){busy=false;b.disabled=false;
          return Promise.all(files.map(function(u){return c.match(u)})).then(function(r){var n=r.filter(Boolean).length;show(n);if(n<files.length)t.textContent=(files.length-n)+' fichier(s) non téléchargé(s). Vérifiez la connexion puis réessayez.'})})});
    };
  };
  if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('/sw.js').catch(function(){});
})();
