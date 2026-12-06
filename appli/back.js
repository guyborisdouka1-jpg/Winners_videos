/* Bouton « ← Retour » commun à toute l'appli Winners */
(function(){
  var NAV={stack:[],replay:false};window.WEC_NAV=NAV;
  // Enregistre des écrans (fonctions globales) pour que Retour revienne à l'écran précédent
  window.wecNav=function(names,seed){if(seed&&typeof window[seed]==='function'&&!NAV.stack.length)NAV.stack.push({f:window[seed],a:[]});names.forEach(function(nm){var f=window[nm];if(typeof f!=='function')return;
    window[nm]=function(){var a=arguments;if(!NAV.replay){NAV.stack.push({f:f,a:a});if(NAV.stack.length>1)try{history.pushState({wec:NAV.stack.length},'',location.pathname+location.search+'#e'+NAV.stack.length)}catch(e){}}return f.apply(this,a)}})};
  window.addEventListener('popstate',function(){if(NAV.stack.length>1){NAV.stack.pop();var t=NAV.stack[NAV.stack.length-1];NAV.replay=true;try{t.f.apply(null,t.a)}finally{NAV.replay=false}scrollTo(0,0)}});
  if(/^#e\d+$/.test(location.hash))try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  function go(){if(typeof window.wecBack==='function'&&window.wecBack()!==false)return;if(NAV.stack.length>1){history.back();return}location.href='/appli/'}
  function add(){if(document.getElementById('wecBack'))return;var b=document.createElement('button');b.id='wecBack';b.type='button';b.textContent='← Retour';
    b.setAttribute('style','position:fixed;left:12px;bottom:14px;z-index:9999;background:#2F3480;color:#fff;border:0;border-radius:999px;padding:11px 18px;font:700 15px system-ui,-apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer');
    b.onclick=go;document.body.appendChild(b);document.body.style.paddingBottom='70px'}
  if(document.readyState!=='loading')add();else document.addEventListener('DOMContentLoaded',add);
})();
