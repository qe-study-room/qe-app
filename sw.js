// เก็บเฉพาะตัวแอป (ไม่มีเนื้อหาติว) เนื้อหาเก็บแยกในเครื่องหลังใส่รหัสแล้ว
const V='qe-f3850782',F=["./", "fonts.css", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "favicon.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('qe-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  if(r.mode==='navigate')return e.respondWith(caches.open(V).then(c=>c.match('./')).then(x=>x||fetch(r)));
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r)))});
