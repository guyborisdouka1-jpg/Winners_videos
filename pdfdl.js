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
      '<a href="'+u.href+'" target="_blank" rel="noopener" style="'+bs+';background:#eef0fb;color:#2F3480">📖 Lire maintenant</a>'+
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
    o.onclick=function(e){if(e.target.id==='pdfSh')return;if(e.target===o||e.target.tagName==='BUTTON'||e.target.tagName==='A')setTimeout(function(){o.remove()},50)};document.body.appendChild(o)}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.hasAttribute('data-nopdf')||a.closest('#pdfSheet'))return;
    var u;try{u=new URL(a.href)}catch(x){return}
    if(!/\.pdf$/i.test(u.pathname)||u.origin!==location.origin)return;e.preventDefault();sheet(a,u)},true);
})();
