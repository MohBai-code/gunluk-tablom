// Uygulamayı internetsiz açar. Yeni sürüm arka planda iner, sonraki açılışta görünür.
const C='tablom-v1',F=["./", "fonts.css", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/barlow-latin-ext-400-normal.woff2", "fonts/barlow-latin-400-normal.woff2", "fonts/barlow-latin-ext-500-normal.woff2", "fonts/barlow-latin-500-normal.woff2", "fonts/barlow-latin-ext-700-normal.woff2", "fonts/barlow-latin-700-normal.woff2", "fonts/barlow-condensed-latin-ext-600-normal.woff2", "fonts/barlow-condensed-latin-600-normal.woff2", "fonts/barlow-condensed-latin-ext-800-italic.woff2", "fonts/barlow-condensed-latin-800-italic.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tablom-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const key=r.mode==='navigate'?'./':r;
  const net=fetch(r,{cache:'no-cache'}).then(async x=>{if(x.ok)await(await caches.open(C)).put(key,x.clone());return x});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(key)).then(m=>m||net));
});
