/* PDF : choix « Lire » ou « Télécharger » (iPhone compris) — Winners' English Center */
(function(){
  function nice(u){var p=u.pathname.split('/').filter(Boolean),f=p.pop()||'document.pdf',d=p.pop()||'';f=f.replace(/\.pdf$/i,'');return 'Winners-'+(d&&!/^(cours|pdf)$/.test(d)?d+'-':'')+f+'.pdf'}
  function sheet(a,u){var o=document.getElementById('pdfSheet');if(o)o.remove();o=document.createElement('div');o.id='pdfSheet';
    o.setAttribute('style','position:fixed;inset:0;z-index:10000;background:rgba(20,22,50,.45);display:flex;align-items:flex-end;justify-content:center;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif');
    var bs='display:block;width:100%;box-sizing:border-box;margin:8px 0 0;padding:15px;border:0;border-radius:14px;font-size:17px;font-weight:700;text-align:center;text-decoration:none;cursor:pointer';
    var name=nice(u);
    o.innerHTML='<div style="background:#fff;width:100%;max-width:480px;border-radius:20px 20px 0 0;padding:18px 16px 26px;box-shadow:0 -6px 24px rgba(0,0,0,.2)"><p style="margin:0 0 6px;font-weight:800;color:#2F3480;font-size:17px">📄 '+(a.textContent||'Document').trim().slice(0,60)+'</p>'+
      '<button type="button" id="pdfSh" style="'+bs+';background:#25D366;color:#fff">📤 Partager · WhatsApp, Fichiers…</button>'+
      '<a id="pdfDl" href="'+u.href.split('#')[0]+'" style="'+bs+';background:#2F3480;color:#fff">⬇️ Télécharger</a>'+
      '<button type="button" id="pdfRd" style="'+bs+';background:#eef0fb;color:#2F3480">📖 Lire maintenant</button>'+
      '<button type="button" style="'+bs+';background:none;color:#666">Annuler</button>'+
      '<p style="margin:10px 0 0;font-size:12.5px;color:#777">« Partager » ouvre le menu de votre téléphone : WhatsApp, Enregistrer dans Fichiers, Mail…</p></div>';
    var dl=o.querySelector('#pdfDl'),sh=o.querySelector('#pdfSh'),file=null;
    var pre=fetch(u.href.split('#')[0],{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.blob()}).then(function(b){file=new File([b],name,{type:'application/pdf'});return file});
    pre.catch(function(){});
    if(!(navigator.canShare&&navigator.canShare({files:[new File(['x'],'t.pdf',{type:'application/pdf'})]}))){sh.style.display='none'}
    sh.onclick=function(ev){ev.stopPropagation();function go(f){navigator.share({files:[f],title:name}).then(function(){o.remove()}).catch(function(e){if(e&&e.name!=='AbortError')alert('Partage impossible : utilisez « Lire », puis le bouton Partager.')})}
      if(file){go(file);return}sh.textContent='⏳ Préparation…';pre.then(function(f){sh.textContent='📤 Toucher encore pour partager';sh.onclick=function(e2){e2.stopPropagation();go(f)}}).catch(function(err){sh.textContent='Fichier introuvable ('+err.message+')'})};
    dl.onclick=function(ev){ev.preventDefault();ev.stopPropagation();var url=dl.getAttribute('href');dl.textContent='⏳ Téléchargement…';
      fetch(url,{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.blob()}).then(function(b){var x=document.createElement('a'),ou=URL.createObjectURL(new Blob([b],{type:'application/pdf'}));x.href=ou;x.download=name;document.body.appendChild(x);x.click();setTimeout(function(){URL.revokeObjectURL(ou);x.remove()},60000);o.remove()})
      .catch(function(err){dl.textContent='⬇️ Télécharger sur mon téléphone';alert('Téléchargement impossible ('+err.message+'). Utilisez « Lire maintenant », puis le bouton Partager › Enregistrer dans Fichiers.')})};
    o.querySelector('#pdfRd').onclick=function(ev){ev.stopPropagation();o.remove();reader(u,(a.textContent||'Document').trim().slice(0,60))};
    o.onclick=function(e){if(e.target.id==='pdfSh')return;if(e.target===o||e.target.tagName==='BUTTON'||e.target.tagName==='A')setTimeout(function(){o.remove()},50)};document.body.appendChild(o)}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.hasAttribute('data-nopdf')||a.closest('#pdfSheet'))return;
    var u;try{u=new URL(a.href)}catch(x){return}
    if(!/\.pdf$/i.test(u.pathname)||u.origin!==location.origin)return;e.preventDefault();var K=gkeys(u.pathname);if(K&&!pdfOk(K)){e.stopPropagation();ask(K,a,u);return}sheet(a,u)},true);
  /* 🔒 PDF des programmes : ouverts d'office pour les étudiants inscrits (et le coach), code d'accès pour les autres */
  var PH={"zero": "72907877fb0786ebfd4907b9019f99cefed6efbeab04cbf9ad36e86fb2a4ce8a", "a1a2": "3e3af1e7906cb17fe8f3a5960e9d210a56bdad2a1138c2e764ec7aadbde7ca79", "b1b2": "09fe4db44569e9f0a37b41bcae7d4c3720137290e01b8fd2afcf6fc0bdc0d3bc", "c1c2": "1a4a9000b3a98456cf5ee7e0789341d05c5241b7bcbeddd6e192f2b05e37c749", "speaking": "3bc3dd6800fcbb5f50a2da36a1ce83d738301d277735ae794cb7515585bfd4a7", "pro": "bb3ad449758a52f7914cc6c6752e934fde1bf47e60333a8f83006399a2fe6230", "jobs": "54f5e29fa60e54abc796aaa3bc29ddef317f66ae6c919436e5ff468b502d324e", "visa": "4f8a932a8284df990ea5d7d7cfe541d335455b4770e1db1adcf81416da00e3c8", "ena": "c8b3266a49c124181ebcdc78651c38cec3f02b9bbfbcfc444cf5cc8016038f03", "fr1": "9088b1572e15f347f1eae9b3253366e14292dba2592592360ffa875dc6648e67", "fr2": "a873135cffbf7b6df0663588ec6640ec8a8c40a0379338aece44ee5e38f9c04b", "ecole": "1184e37aa4f128bac11c6d373af955520f60d4c676b29945edadda82c6e4b035", "kids": "9dbd96309d06ce96b2c34e03d97fb12d7259b1b3f13c7f309462aa5452004ae4"};
  var GRAMG={debutant:['zero','a1a2','visa'],intermediaire:['b1b2','c1c2','pro','jobs','ena']};
  function gkeys(path){var m=path.match(/\/cours\/([a-z0-9]+)\/([^\/]+)$/i);if(!m)return null;var d=m[1].toLowerCase(),f=m[2].toLowerCase();
    if(/corrige/.test(f))return ['__coach'];
    if(d==='grammaire'){var lv=(f.match(/grammaire-([a-z]+)/)||[])[1];return GRAMG[lv]||null}
    return PH[d]?[d]:null}
  function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function pdfOk(K){var me=null,mp=[];try{me=JSON.parse(ls('wec_eleve')||'null');mp=JSON.parse(ls('wec_mesprogs')||'[]')||[]}catch(e){}
    if(ls('wec_coach')||(me&&me.coach))return true;if(K[0]==='__coach')return false;
    var mine=[me&&me.prog].concat(mp).filter(Boolean).map(function(x){return /^(primaire|college|ecole)$/.test(x)?'ecole':x});
    return K.some(function(k){return mine.indexOf(k)>=0||ls('wec_pdf_'+k)})}
  function hx(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('')}
  function ask(K,a,u){var o=document.createElement('div');o.id='pdfLock';
    o.setAttribute('style','position:fixed;inset:0;z-index:10001;background:rgba(20,22,50,.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif');
    var bs='display:block;width:100%;box-sizing:border-box;margin:8px 0 0;padding:14px;border:0;border-radius:12px;font-size:16px;font-weight:700;text-align:center;text-decoration:none;cursor:pointer';
    var co=K[0]==='__coach';
    o.innerHTML='<div style="background:#fff;max-width:420px;width:100%;border-radius:18px;padding:20px 18px"><p style="margin:0 0 6px;font-weight:800;color:#2F3480;font-size:18px">🔒 Document réservé</p>'+
      (co?'<p style="margin:0 0 6px;color:#333">Ce corrigé est réservé à l’équipe Winners’.</p>':
      '<p style="margin:0 0 10px;color:#333">Ce document est réservé aux <b>étudiants inscrits</b> : il s\'ouvre tout seul dans leur espace étudiant. Vous pouvez lire gratuitement un extrait. Si l’équipe Winners’ vous a donné un <b>code d\'accès</b>, tapez-le ici.</p>'+
      '<input id="pdfC" autocomplete="off" autocapitalize="characters" placeholder="Code d\'accès (ex. PDF-XXXXXX)" style="width:100%;box-sizing:border-box;padding:13px;border:1.5px solid #d6d9ea;border-radius:12px;font-size:17px;text-transform:uppercase"><p id="pdfE" style="color:#B83A35;margin:6px 0 0;font-size:14px"></p>'+
      '<button type="button" id="pdfV" style="'+bs+';background:#2F3480;color:#fff">🔓 Ouvrir le document</button>'+
      (/\/livre[^\/]*\.pdf$/i.test(u.pathname)?'<a href="/appli/livre/?f='+encodeURIComponent(u.pathname.replace(/^\//,''))+'" data-nopdf style="'+bs+';background:#1F8A4C;color:#fff">📖 Lire un extrait gratuit (1re leçon)</a>':'')+'<a href="/appli/student/" data-nopdf style="'+bs+';background:#eef0fb;color:#2F3480">🔑 Je suis étudiant : entrer mon code élève</a>'+
      '<a href="/appli/#nosProgs" data-nopdf style="'+bs+';background:#FFF6E0;color:#8a5a00">📚 Découvrir nos programmes</a>')+
      '<button type="button" id="pdfX" style="'+bs+';background:none;color:#666">Fermer</button></div>';
    document.body.appendChild(o);o.querySelector('#pdfX').onclick=function(){o.remove()};o.onclick=function(e){if(e.target===o)o.remove()};
    if(co)return;var inp=o.querySelector('#pdfC');
    function go(){var c=inp.value.trim().toUpperCase().replace(/\s+/g,'');if(!c)return;if(!/^PDF-/.test(c))c='PDF-'+c.replace(/^PDF/,'');
      if(!(window.crypto&&crypto.subtle)){o.querySelector('#pdfE').textContent='Votre navigateur ne peut pas vérifier le code. Ouvrez l\'application avec Chrome.';return}
      var i=0;(function nx(){if(i>=K.length){o.querySelector('#pdfE').textContent='Code incorrect. Vérifiez auprès de l’équipe Winners’.';return}var k=K[i++];
        crypto.subtle.digest('SHA-256',new TextEncoder().encode('wecpdf:'+k+':'+c)).then(function(b){if(hx(b)===PH[k]){try{localStorage.setItem('wec_pdf_'+k,'1')}catch(e){}o.remove();sheet(a,u)}else nx()})})()}
    o.querySelector('#pdfV').onclick=go;inp.onkeydown=function(e){if(e.key==='Enter')go()};setTimeout(function(){inp.focus()},50)}


  /* Lecteur intégré : le PDF s'ouvre DANS l'appli, avec « ← Retour » (plus de blocage dans l'appli installée) */
  var PJ=null;function lib(cb){if(window.pdfjsLib)return cb(window.pdfjsLib);if(PJ){PJ.push(cb);return}PJ=[cb];var s=document.createElement('script');s.src='/lib/pdfjs/pdf.min.js';
    s.onload=function(){window.pdfjsLib.GlobalWorkerOptions.workerSrc='/lib/pdfjs/pdf.worker.min.js';PJ.forEach(function(f){f(window.pdfjsLib)});PJ=null};s.onerror=function(){PJ.forEach(function(f){f(null)});PJ=null};document.head.appendChild(s)}
  function reader(u,title){var R=document.getElementById('pdfRead');if(R)R.remove();R=document.createElement('div');R.id='pdfRead';
    R.setAttribute('style','position:fixed;inset:0;z-index:10001;background:#525659;display:flex;flex-direction:column;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif');
    R.innerHTML='<div style="display:flex;align-items:center;gap:8px;background:#2F3480;color:#fff;padding:10px 12px;padding-top:max(10px,env(safe-area-inset-top))"><button type="button" id="pdfBack" style="border:0;background:#F2B33D;color:#2F3480;font-weight:800;font-size:16px;border-radius:10px;padding:9px 12px;cursor:pointer">← Retour</button><div style="flex:1;font-weight:700;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+title.replace(/</g,'&lt;')+'</div></div><div id="pdfPages" style="flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:8px 0;text-align:center"><p style="color:#fff;margin-top:40px">⏳ Ouverture du document…</p></div>';
    document.body.appendChild(R);document.documentElement.style.overflow='hidden';
    var closed=false;function close(){if(closed)return;closed=true;R.remove();document.documentElement.style.overflow=''}
    try{history.pushState({pdfRead:1},'')}catch(e){}
    window.addEventListener('popstate',function pp(){window.removeEventListener('popstate',pp);close()});
    R.querySelector('#pdfBack').onclick=function(){if(history.state&&history.state.pdfRead)history.back();else close()};
    var box=R.querySelector('#pdfPages'),pg=parseInt((u.hash.match(/page=(\d+)/)||[])[1]||'1',10);
    lib(function(L){if(!L){box.innerHTML='<iframe src="'+u.href+'" style="width:100%;height:100%;border:0;background:#fff"></iframe>';return}
      L.getDocument(u.href.split('#')[0]).promise.then(function(doc){box.innerHTML='';var W=Math.min(box.clientWidth-16,900),dpr=Math.min(window.devicePixelRatio||1,2),cs=[];
        for(var i=1;i<=doc.numPages;i++){var c=document.createElement('canvas');c.style.cssText='display:block;margin:0 auto 8px;background:#fff;max-width:100%;box-shadow:0 1px 4px rgba(0,0,0,.4)';c.dataset.n=i;box.appendChild(c);cs.push(c)}
        function draw(c){if(c.dataset.ok)return;c.dataset.ok=1;doc.getPage(+c.dataset.n).then(function(p){var v=p.getViewport({scale:1}),sc=W/v.width,vp=p.getViewport({scale:sc*dpr});c.width=vp.width;c.height=vp.height;c.style.width=(vp.width/dpr)+'px';p.render({canvasContext:c.getContext('2d'),viewport:vp})})}
        doc.getPage(1).then(function(p){var v=p.getViewport({scale:1}),h=Math.round(W*v.height/v.width);cs.forEach(function(c){c.style.width=W+'px';c.style.height='auto';c.width=W;c.height=h});
          var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){draw(e.target);io.unobserve(e.target)}})},{root:box,rootMargin:'800px 0px'}):null;
          cs.forEach(function(c){io?io.observe(c):draw(c)});if(pg>1&&cs[pg-1])cs[pg-1].scrollIntoView()})
      }).catch(function(){box.innerHTML='<p style="color:#fff;margin:40px 16px">Impossible d\'ouvrir le document. Vérifiez votre connexion, puis réessayez.</p>'})})}
})();
