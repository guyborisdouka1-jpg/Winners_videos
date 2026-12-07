/* PDF : choix « Lire » ou « Télécharger » (iPhone compris) — Winners' English Center */
(function(){
  function nice(u){var p=u.pathname.split('/').filter(Boolean),f=p.pop()||'document.pdf',d=p.pop()||'';f=f.replace(/\.pdf$/i,'');return 'Winners-'+(d&&!/^(cours|pdf)$/.test(d)?d+'-':'')+f+'.pdf'}
  function sheet(a,u){var o=document.getElementById('pdfSheet');if(o)o.remove();o=document.createElement('div');o.id='pdfSheet';
    o.setAttribute('style','position:fixed;inset:0;z-index:10000;background:rgba(20,22,50,.45);display:flex;align-items:flex-end;justify-content:center;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif');
    var bs='display:block;width:100%;box-sizing:border-box;margin:8px 0 0;padding:15px;border:0;border-radius:14px;font-size:17px;font-weight:700;text-align:center;text-decoration:none;cursor:pointer';
    var name=nice(u);
    o.innerHTML='<div style="background:#fff;width:100%;max-width:480px;border-radius:20px 20px 0 0;padding:18px 16px 26px;box-shadow:0 -6px 24px rgba(0,0,0,.2)"><p style="margin:0 0 6px;font-weight:800;color:#2F3480;font-size:17px">📄 '+(a.textContent||'Document').trim().slice(0,60)+'</p>'+
      '<a id="pdfDl" href="'+u.href.split('#')[0]+'" download="'+name+'" style="'+bs+';background:#2F3480;color:#fff">⬇️ Télécharger sur mon téléphone</a>'+
      '<a href="'+u.href+'" target="_blank" rel="noopener" style="'+bs+';background:#eef0fb;color:#2F3480">📖 Lire maintenant</a>'+
      '<button type="button" style="'+bs+';background:none;color:#666">Annuler</button>'+
      '<p style="margin:10px 0 0;font-size:12.5px;color:#777">Sur iPhone : touchez « Télécharger », puis le document se trouve dans l\'app <b>Fichiers</b> › Téléchargements.</p></div>';
    o.onclick=function(e){if(e.target===o||e.target.tagName==='BUTTON'||e.target.tagName==='A')setTimeout(function(){o.remove()},50)};document.body.appendChild(o)}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.hasAttribute('data-nopdf')||a.closest('#pdfSheet'))return;
    var u;try{u=new URL(a.getAttribute('href'),location.href)}catch(x){return}
    if(!/\.pdf$/i.test(u.pathname)||u.origin!==location.origin)return;e.preventDefault();sheet(a,u)},true);
})();
