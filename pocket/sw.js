const version='omoura-pocket-wave-v1';
const files=['./','./index.html','./style.css','./compatibility.html','./compatibility.js','./y2027.html','./y2027.js','./year-wave.svg','./guide-sound.js','./fortune.js','./reading.js','./app.js','./chat.html','./chat.js','./chat-data.js','./ai-chat.html','./ai-chat-config.js','./ai-preview.js','./icon.png','./icon512.png','./manifest.webmanifest',...['yoru','shion','asahi','sumire','hina','kai','nagi'].map(g=>'./img/'+g+'.jpg')];
const urls=new Set(files.map(f=>new URL(f,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll([...urls].map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();
 for(const k of await caches.keys())if(['omoura-pocket-1206-v1','omoura-pocket-7-v2','omoura-pocket-chat-preview-v1','omoura-pocket-ai-chat-v1','omoura-pocket-tarot-v1','omoura-pocket-line-v1','omoura-pocket-2027-v1','omoura-pocket-2027-v2','omoura-pocket-first-impression-v1'].includes(k))await caches.delete(k);
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!urls.has(event.request.url))return;
 event.respondWith(caches.open(version).then(async cache=>(await cache.match(event.request))||fetch(event.request)))
});