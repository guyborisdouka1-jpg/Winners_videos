/* Winners' English Center — boutons de paiement Wave / Orange Money
   wecPay(montant, motif, note) renvoie le HTML d'une carte de paiement.
   Montant prérempli dans Wave et Orange Money ; autre moyen → /payer/. */
(function(){
  var WAVE='https://pay.wave.com/m/M_ci_SKQCNXveMyrP/c/ci/?amount=';
  var OM='https://multi.app.orange-money.com/app/v1/kapptivate/qrcode/odyssee/?id=codgen1-63272e06c88144c9a709f38af156e5ce&v=1&amount=';
  var WA='2250767037284';
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}
  var b='display:block;width:100%;box-sizing:border-box;text-align:center;border-radius:12px;padding:14px;margin:8px 0 0;color:#fff;font-size:17px;font-weight:800;text-decoration:none;';
  window.wecPay=function(m,motif,note){
    m=parseInt(String(m).replace(/\D/g,''),10)||0;
    var cap='https://wa.me/'+WA+'?text='+encodeURIComponent('Bonjour Winners\' English Center, voici la capture de mon paiement'+(m?' de '+fmt(m)+' F':'')+(motif?' ('+motif+')':'')+'.');
    var autre='/payer/?'+(m?'m='+m+'&':'')+'motif='+encodeURIComponent(motif||'');
    return '<div class="card" style="text-align:left"><b>💳 Payer maintenant'+(m?' : '+fmt(m)+' F':'')+'</b>'+
      (note?'<p class="muted" style="margin:6px 0 0;font-size:14px">'+esc(note)+'</p>':'')+
      (m?'<a href="'+WAVE+m+'" style="'+b+'background:#1DC3F0">🌊 Payer '+fmt(m)+' F avec Wave</a>'+
         '<a href="'+OM+m+'" style="'+b+'background:#FF7900">🟠 Payer '+fmt(m)+' F avec Orange Money</a>':'')+
      '<a href="'+cap+'" target="_blank" rel="noopener" style="'+b+'background:#25D366">📤 Envoyer ma capture de paiement</a>'+
      '<p class="muted" style="margin:10px 0 0;font-size:13px">Moov Money, un autre montant ou un virement : <a href="'+autre+'">autres moyens de paiement</a>. Vous pouvez aussi payer plus tard, après avoir parlé à l\'équipe Winners\'.</p></div>';
  };
})();
