/* 앱 파일을 태블릿에 저장해 두고 인터넷 없이 열어요. 파일을 고치면 아래 번호를 올려 주세요. */
const C='kubc-board-7',F=['./','index.html','manifest.webmanifest','font.woff2','icon-192.png','icon-512.png','icon-mask.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kubc-board-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
  e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||(e.request.mode=='navigate'?caches.match('index.html').then(i=>i||fetch(e.request)):fetch(e.request))));
});
