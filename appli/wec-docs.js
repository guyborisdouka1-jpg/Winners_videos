/* Winners' English Center : modèles communs des attestations et des relevés (filigrane du logo, sans orange) */
(function(){
var LOGO='https://winnersenglishcenter.com/logo.png';
/* Signature : image /img/signature.png si elle existe, sinon signature manuscrite stylisée */
var SIG='<div class="s" style="position:relative;height:24mm"><img src="https://winnersenglishcenter.com/img/signature.png" alt="" style="height:24mm;max-width:70mm;object-fit:contain;position:absolute;left:50%;top:0;transform:translateX(-50%)" onload="var q=document.querySelector(\'.seal\');if(q)q.style.visibility=\'hidden\'" onerror="this.outerHTML=\'G. B. Douka\'"></div>';
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var FONTS='<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;600;700&family=Great+Vibes&display=swap" rel="stylesheet">';
var BASE='*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;background:#E9EBF5;color:#16183A;font-family:"Plus Jakarta Sans",Arial,sans-serif}'+
 '.np{text-align:center;padding:12px;font-family:Arial,sans-serif}.np button{background:#2B3192;color:#fff;border:0;border-radius:12px;padding:12px 22px;font-size:16px;font-weight:bold;cursor:pointer}'+
 '.ap{display:inline-block;margin:8px auto 0;background:#E0283E;color:#fff;padding:6px 14px;border-radius:8px;font:bold 14px Arial}'+
 '.wm{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);opacity:.055;pointer-events:none;z-index:0}.z{position:relative;z-index:1}'+
 '@media print{.np,.ap{display:none}body{background:#fff}}';
function page(lang,title,css,body,apercu){
 return '<!doctype html><html lang="'+(lang==='en'?'en':'fr')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title>'+FONTS+'<style>'+BASE+css+'</style></head><body>'+
  '<div class="np"><button onclick="print()">⬇️ '+(lang==='en'?'Download (PDF) / Print':'Télécharger (PDF) / Imprimer')+'</button>'+(apercu?'<br><div class="ap">'+esc(apercu)+'</div>':'')+'</div>'+body+
  '<script>function fit(){var p=document.querySelectorAll(".pg");var W=document.documentElement.clientWidth;[].forEach.call(p,function(x){var w=x.offsetWidth;var s=Math.min(1,(W-8)/w);x.style.transform=s<1?"scale("+s+")":"";x.style.transformOrigin="top left";x.parentNode.style.height=s<1?(x.offsetHeight*s)+"px":"";x.parentNode.style.width=s<1?(w*s)+"px":""})}addEventListener("resize",fit);addEventListener("load",fit);fit();matchMedia("print").addListener&&matchMedia("print").addListener(function(m){if(m.matches)[].forEach.call(document.querySelectorAll(".pg"),function(x){x.style.transform="";x.parentNode.style.height="";x.parentNode.style.width=""});else fit()})<\/script></body></html>';
}
/* ---------- Attestation (A4 paysage) ---------- */
function attestation(o){
 var en=o.lang==='en';
 var css='@page{size:A4 landscape;margin:0}.wrap{margin:0 auto 20px;overflow:hidden}.pg{width:297mm;height:210mm;background:#fff;position:relative;padding:9mm;margin:0 auto;box-shadow:0 10px 40px rgba(26,30,99,.18)}'+
  '.fr{position:relative;height:100%;border:1.4mm solid #2B3192;padding:10mm 18mm 9mm;display:flex;flex-direction:column;justify-content:space-between;text-align:center;overflow:hidden}'+
  '.fr:before{content:"";position:absolute;inset:2.2mm;border:.35mm solid #C9CDF2;pointer-events:none}'+
  '.band{position:absolute;top:0;left:0;right:0;height:3.2mm;background:linear-gradient(90deg,#1A1E63 0 50%,#E0283E 50% 100%)}'+
  '.hd{display:flex;align-items:center;justify-content:center;gap:12px}.hd img{width:58px;height:58px;border-radius:50%}.hd b{display:block;font:800 17px Montserrat,Arial;color:#1A1E63;letter-spacing:.06em;text-align:left}.hd small{display:block;font:600 11.5px "Plus Jakarta Sans",Arial;color:#575C85;letter-spacing:.12em;text-transform:uppercase;text-align:left}'+
  'h1{font:800 46px Montserrat,Arial;color:#1A1E63;letter-spacing:.22em;margin:4mm 0 0}.sub{font:700 14px Montserrat,Arial;color:#E0283E;letter-spacing:.32em;text-transform:uppercase}'+
  '.t{font-size:17px;line-height:1.55;color:#2B2E52;margin:0}.n{font:700 40px Montserrat,Arial;color:#2B3192;margin:3mm 0 1mm}.bar{width:38mm;height:1.1mm;background:#E0283E;margin:0 auto 4mm;border-radius:1mm}'+
  '.pr{font:700 19px Montserrat,Arial;color:#1A1E63}.chips{display:flex;justify-content:center;gap:5mm;margin-top:5mm}.chip{border:.4mm solid #C9CDF2;border-radius:3mm;padding:2.2mm 6mm;min-width:38mm}.chip small{display:block;font:700 10px "Plus Jakarta Sans",Arial;color:#575C85;letter-spacing:.14em;text-transform:uppercase}.chip b{font:800 18px Montserrat,Arial;color:#1A1E63}'+
  '.ft{display:flex;justify-content:space-between;align-items:flex-end;text-align:left;font-size:11.5px;color:#575C85}.ft b{color:#1A1E63}'+
  '.sg{text-align:center;min-width:70mm}.sg .s{font:400 34px "Great Vibes","Brush Script MT",cursive;color:#2B3192;line-height:1}.sg .l{border-top:.3mm solid #1A1E63;margin:1mm 0 1.5mm}'+
  '.det{display:grid;grid-template-columns:1fr 1.3fr 1fr;gap:1.6mm 5mm;margin:3.5mm auto 0;max-width:235mm;text-align:left;border-top:.3mm solid #E3E6F7;border-bottom:.3mm solid #E3E6F7;padding:2.6mm 0}.det div{font-size:11.5px;line-height:1.3}.det small{display:block;font:700 8.6px "Plus Jakarta Sans",Arial;color:#575C85;letter-spacing:.12em;text-transform:uppercase}.det b{color:#1A1E63}.det div:nth-child(3n){text-align:right}'+
  '.fo{font-size:12px;font-style:italic;color:#3B3F66;margin:2.6mm 0 0}'+
  '.seal{width:30mm;height:30mm;border-radius:50%;border:.8mm solid #2B3192;box-shadow:inset 0 0 0 1.6mm #fff,inset 0 0 0 2mm #2B3192;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 9.5px Montserrat,Arial;color:#2B3192;letter-spacing:.08em;text-align:center;transform:rotate(-8deg)}.seal big{font-size:15px;color:#E0283E}';
 var dense=o.details&&o.details.length;if(dense)css+='h1{font-size:38px;margin-top:2mm}.n{font-size:34px;margin:2mm 0 1mm}.t{font-size:15.5px;line-height:1.45}.bar{margin-bottom:2.5mm}.chips{margin-top:3mm}.chip{padding:1.6mm 5mm}.chip b{font-size:16px}.fr{padding:8mm 16mm 7mm}';
 var det=dense?'<div class="det">'+o.details.filter(function(d){return d&&d[1]}).map(function(d){return '<div><small>'+esc(d[0])+'</small><b>'+esc(d[1])+'</b></div>'}).join('')+'</div>':'';
 var chips=(o.chips||[]).map(function(c){return '<div class="chip"><small>'+esc(c[0])+'</small><b>'+esc(c[1])+'</b></div>'}).join('');
 var body='<div class="wrap"><div class="pg"><div class="fr"><div class="band"></div><img class="wm" src="'+LOGO+'" alt="" style="width:120mm">'+
  '<div class="z"><div class="hd"><img src="'+LOGO+'" alt=""><div><b>WINNERS\' ENGLISH CENTER</b><small>Cocody Riviera Palmeraie · Abidjan</small></div></div>'+
  '<h1>'+esc(o.titre||(en?'CERTIFICATE':'ATTESTATION'))+'</h1><div class="sub">'+esc(o.sous||(en?'of achievement':'de réussite'))+'</div></div>'+
  '<div class="z"><p class="t">'+esc(o.intro||(en?'This is to certify that':'Nous attestons que'))+'</p><div class="n">'+esc(o.nom)+'</div><div class="bar"></div><p class="t">'+o.corps+'</p>'+(chips?'<div class="chips">'+chips+'</div>':'')+det+(o.formule!==false?'<p class="fo">'+(en?'This certificate is issued to serve and avail where and when necessary.':'En foi de quoi, la présente attestation lui est délivrée pour servir et valoir ce que de droit.')+'</p>':'')+'</div>'+
  '<div class="z ft"><div>'+(o.num?'N° <b>'+esc(o.num)+'</b><br>':'')+(o.date?(en?'Issued in Abidjan on ':'Fait à Abidjan, le ')+'<b>'+esc(o.date)+'</b><br>':'')+(o.verif?(en?'Check it at ':'Vérifiable sur ')+esc(o.verif):'')+'</div>'+
  '<div class="seal">WINNERS\'<br>ENGLISH<br>CENTER<big>★</big>'+(o.annee||new Date().getFullYear())+'</div>'+
  '<div class="sg"><div style="font:700 12px Montserrat,Arial;color:#1A1E63;letter-spacing:.06em">'+(en?'THE DIRECTOR':'LE DIRECTEUR')+'</div>'+SIG+'<div class="l"></div><b>Guy Boris DOUKA</b><br>Winners\' English Center<br>07 67 03 72 84 · winnersenglishcenter.com</div></div>'+
  '</div></div></div>';
 return page(o.lang,(en?'Certificate ':'Attestation ')+(o.num||''),css,body,o.apercu);
}
/* ---------- Relevé de résultats (A4 portrait) ---------- */
function releve(o){
 var en=o.lang==='en';
 var css='@page{size:A4;margin:0}.wrap{margin:0 auto 20px;overflow:hidden}.pg{width:210mm;min-height:297mm;background:#fff;position:relative;margin:0 auto;box-shadow:0 10px 40px rgba(26,30,99,.18);overflow:hidden}'+
  '.wm{position:fixed}@media screen{.wm{position:absolute}}'+
  '.top{background:linear-gradient(120deg,#1A1E63,#2B3192);color:#fff;padding:9mm 14mm 8mm;display:flex;align-items:center;gap:5mm}.top img{width:20mm;height:20mm;border-radius:50%;background:#fff}.top h1{font:800 25px Montserrat,Arial;margin:0;letter-spacing:.04em}.top p{margin:1mm 0 0;font-size:12.5px;color:#C9CDF2}.top .no{margin-left:auto;text-align:right;font-size:11px;color:#C9CDF2}.top .no b{display:block;color:#fff;font-size:12.5px}'+
  '.st{height:1.6mm;background:#E0283E}.in{padding:8mm 14mm 10mm}'+
  '.id{display:grid;grid-template-columns:1fr 1fr;gap:2.5mm 8mm;border:.35mm solid #E3E6F7;border-radius:3mm;padding:4mm 5mm;background:rgba(245,246,255,.75)}.id div{font-size:13px}.id small{display:block;font:700 9.5px "Plus Jakarta Sans",Arial;color:#575C85;letter-spacing:.12em;text-transform:uppercase}.id b{color:#1A1E63}'+
  '.res{display:flex;gap:4mm;margin:6mm 0}.box{flex:1;border-radius:3mm;padding:4mm;text-align:center;border:.35mm solid #E3E6F7}.box small{display:block;font:700 9.5px "Plus Jakarta Sans",Arial;color:#575C85;letter-spacing:.12em;text-transform:uppercase}.box b{font:800 24px Montserrat,Arial;color:#1A1E63}.box.main{background:#1A1E63;border-color:#1A1E63}.box.main small{color:#C9CDF2}.box.main b{color:#fff;font-size:30px}.ok b{color:#1F8A4C}.ko b{color:#E0283E}'+
  'h2{font:800 14px Montserrat,Arial;color:#1A1E63;letter-spacing:.08em;text-transform:uppercase;margin:7mm 0 2.5mm;padding-bottom:1.5mm;border-bottom:.5mm solid #E0283E;display:inline-block}'+
  'table{width:100%;border-collapse:collapse;font-size:12.5px;background:rgba(255,255,255,.6)}th{background:#2B3192;color:#fff;text-align:left;padding:2.2mm 3mm;font:700 11px "Plus Jakarta Sans",Arial;letter-spacing:.06em;text-transform:uppercase}td{padding:2.2mm 3mm;border-bottom:.3mm solid #E3E6F7;vertical-align:top}tr.f td{background:rgba(238,240,255,.8);font-weight:700}'+
  '.pb{height:2mm;background:#E3E6F7;border-radius:1mm;margin-top:1mm;min-width:22mm}.pb i{display:block;height:100%;border-radius:1mm;background:#2B3192}'+
  '.tag{display:inline-block;font:700 10px "Plus Jakarta Sans",Arial;letter-spacing:.08em;padding:.6mm 2mm;border-radius:1mm;background:#E0283E;color:#fff;margin-left:2mm;vertical-align:middle}'+
  '.ft{display:flex;justify-content:space-between;align-items:flex-end;margin-top:10mm;font-size:11.5px;color:#575C85}.sg{text-align:center;min-width:62mm}.sg .s{font:400 30px "Great Vibes","Brush Script MT",cursive;color:#2B3192;line-height:1}.sg .l{border-top:.3mm solid #1A1E63;margin:1mm 0 1.5mm}.sg b{color:#1A1E63}'+
  '.msg{margin-top:6mm;padding:3mm 4mm;border-left:1mm solid #2B3192;background:rgba(245,246,255,.8);font-size:12.5px}';
 var id=(o.ident||[]).map(function(r){return '<div><small>'+esc(r[0])+'</small><b>'+esc(r[1])+'</b></div>'}).join('');
 var res='<div class="res"><div class="box main"><small>'+(en?'Mark':'Note')+'</small><b>'+esc(o.note)+'</b></div><div class="box"><small>'+(en?'Grade':'Mention')+'</small><b>'+esc(o.mention||'—')+'</b></div>'+(o.decision?'<div class="box '+(o.admis?'ok':'ko')+'"><small>'+(en?'Decision':'Décision')+'</small><b>'+esc(o.decision)+'</b></div>':'')+'</div>';
 var blocs=(o.blocs||[]).map(function(b){return '<h2>'+b[0]+'</h2>'+b[1]}).join('');
 var body='<div class="wrap"><div class="pg"><img class="wm" src="'+LOGO+'" alt="" style="width:135mm"><div class="z"><div class="top"><img src="'+LOGO+'" alt=""><div><h1>'+esc(o.titre||(en?'RESULTS SHEET':'RELEVÉ DE NOTES'))+'</h1><p>Winners\' English Center · Cocody Riviera Palmeraie, Abidjan</p></div><div class="no">'+(o.num?'N°<b>'+esc(o.num)+'</b>':'')+'</div></div><div class="st"></div>'+
  '<div class="in"><div class="id">'+id+'</div>'+res+blocs+
  (o.message?'<div class="msg">'+o.message+'</div>':'')+
  '<div class="ft"><div>'+(en?'Issued on ':'Établi le ')+esc(o.date||new Date().toLocaleDateString(en?'en-GB':'fr-FR'))+'<br>winnersenglishcenter.com · WhatsApp 07 67 03 72 84</div><div class="sg"><div style="font:700 11px Montserrat,Arial;color:#1A1E63;letter-spacing:.06em">'+(en?'THE DIRECTOR':'LE DIRECTEUR')+'</div>'+SIG+'<div class="l"></div><b>Guy Boris DOUKA</b><br>Winners\' English Center</div></div></div></div></div></div>';
 return page(o.lang,(en?'Results ':'Relevé ')+(o.num||''),css,body,o.apercu);
}
function bar(n,s){var p=s?Math.max(0,Math.min(100,Math.round(100*n/s))):0;return '<div class="pb"><i style="width:'+p+'%"></i></div>'}
function open(html){var w=window.open('','_blank');if(!w)return false;w.document.write(html);w.document.close();return true}
window.WECDOC={attestation:attestation,releve:releve,bar:bar,open:open,esc:esc};
})();
