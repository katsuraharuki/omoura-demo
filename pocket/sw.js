const version='omoura-pocket-7-v2';
const files=['./','./index.html','./style.css','./fortune.js','./reading.js','./app.js','./icon.png','./icon512.png','./manifest.webmanifest',...['yoru','shion','asahi','sumire','hina','kai','nagi'].map(g=>'./img/'+g+'.jpg')];
const urls=new Set(files.map(f=>new URL(f,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll([...urls].map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();
 for(const k of await caches.keys())if(k==='omoura-pocket-1206-v1')await caches.delete(k);
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!urls.has(event.request.url))return;
 event.respondWith(caches.open(version).then(async cache=>(await cache.match(event.request))||fetch(event.request)))
});