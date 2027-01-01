// Offline-Betrieb. Bei jeder Änderung an der App die Nummer erhöhen.
const C='trauzeugen-v7';
const F=['./','spiel.html','missionen.html','schwindel.html','blumen.svg','figtree-latin-wght-normal.woff2','playfair-display-latin-wght-normal.woff2','manifest.webmanifest','icon-192.png','icon-180.png','datenschutz.html'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trauzeugen-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
