/* Winners' English Center — fonctionnement hors ligne.
   - Pages et données : réseau d'abord (toujours à jour), copie gardée pour le hors-ligne.
   - Audios, vidéos, PDF, images : gardés une fois téléchargés (cache « wec-media », jamais vidé aux mises à jour). */
const CACHE='wec-app-v11', MEDIA='wec-media';
const BASE=['/','/index.html','/appli/','/appli/index.html','/appli/student/','/appli/kids/','/appli/noel/','/appli/challenge/','/appli/coach/','/appli/acces/','/parents/',
  '/appli/back.js','/appli/offline.js','/pdfdl.js','/programmes.js','/eleves.js','/wec.js','/test.js','/lecons.js','/actu.js','/certificats.js','/avis.js',
  '/logo.png','/manifest.json','/img/icon-192.png','/cours/kids/data.json','/cours/kids/persos.jpg','/cours/challenge/days.js','/cours/noel/data.js'];
const MEDIA_RE=/\.(mp3|mp4|m4a|pdf|jpg|jpeg|png|webp|svg|gif)$/i;
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(BASE.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE&&x!==MEDIA).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
function ranged(res,range){return res.blob().then(b=>{const m=/bytes=(\d*)-(\d*)/.exec(range)||[];let s=m[1]?+m[1]:0,en=m[2]?+m[2]:b.size-1;if(!m[1]&&m[2]){s=b.size-(+m[2]);en=b.size-1}en=Math.min(en,b.size-1);
  return new Response(b.slice(s,en+1),{status:206,statusText:'Partial Content',headers:{'Content-Type':res.headers.get('Content-Type')||'video/mp4','Content-Range':'bytes '+s+'-'+en+'/'+b.size,'Content-Length':String(en-s+1),'Accept-Ranges':'bytes'}})})}
function media(r){const range=r.headers.get('range'),key=r.url;
  return caches.open(MEDIA).then(c=>c.match(key).then(hit=>{
    if(hit)return range?ranged(hit,range):hit;
    if(range)return fetch(r);/* lecture en continu : on ne garde pas les morceaux */
    return fetch(r).then(res=>{if(res.ok&&res.status===200)c.put(key,res.clone());return res});
  }));}
function page(r){const key=r.url;
  const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res});
  const slow=new Promise(ok=>setTimeout(ok,6000));
  const fromCache=()=>caches.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==='navigate'?caches.match('/appli/'):undefined)).then(h=>h||Response.error());
  return Promise.race([net.catch(()=>null),slow.then(()=>'slow')]).then(v=>{
    if(v&&v!=='slow')return v;
    return caches.match(r,{ignoreSearch:true}).then(h=>h||net.catch(fromCache));
  }).catch(fromCache);}
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(MEDIA_RE.test(u.pathname)?media(r).catch(()=>caches.open(MEDIA).then(c=>c.match(r.url,{ignoreSearch:true})).then(h=>h?(r.headers.get('range')?ranged(h,r.headers.get('range')):h):Response.error())):page(r));
});
