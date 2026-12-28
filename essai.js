/* Winners : fin automatique des accès d'essai (date fixe ou X jours après la 1re ouverture). */
(function(){try{
  var me=JSON.parse(localStorage.getItem('wec_eleve')||'null');if(!me||!me.essai||me.coach||!me.exp)return;
  if(Date.now()<=Date.parse(me.exp))return;
  localStorage.removeItem('wec_eleve');
  var mp=JSON.parse(localStorage.getItem('wec_mesprogs')||'[]').filter(function(x){return x!==me.prog&&!(me.prog==='secondaire'&&/^(oral|college)$/.test(x))});
  localStorage.setItem('wec_mesprogs',JSON.stringify(mp));
  localStorage.setItem('wec_essai_fini',me.prog);
}catch(e){}})();
