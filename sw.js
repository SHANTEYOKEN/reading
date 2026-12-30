/* 先用存好的檔案馬上開啟，再在背景更新一次 */
const C='rd-14',F=['./','index.html','app.js','gas.js','zhuyin.js','kai-core.woff2','ar.js','qr.js','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='rd-font').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const h=await c.match(e.request,{ignoreSearch:true}),n=fetch(e.request).then(r=>{if(r.ok)c.put(u.pathname,r.clone());return r});if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
