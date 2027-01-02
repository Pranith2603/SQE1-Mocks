const CACHE="sqe1-cfd0925678";const ASSETS=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "data/FLK1-01.json", "data/FLK1-02.json", "data/FLK1-03.json", "data/FLK1-04.json", "data/FLK1-05.json", "data/FLK1-06.json", "data/FLK1-07.json", "data/FLK1-08.json", "data/FLK1-09.json", "data/FLK1-10.json", "data/FLK1-14.json", "data/FLK1-15.json", "data/FLK1-16.json", "data/FLK2-01.json", "data/FLK2-02.json", "data/FLK2-03.json", "data/FLK2-04.json", "data/FLK2-05.json", "data/FLK2-06.json", "data/FLK2-07.json", "data/FLK2-08.json", "data/FLK2-09.json", "data/FLK2-10.json", "data/FLK2-14.json", "data/FLK2-15.json", "data/FLK2-16.json"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);for(const a of ASSETS){for(let t=0;t<3;t++){try{const r=await fetch(a,{cache:"reload"});if(r.ok){await c.put(a,r);break}}catch(err){}}}await self.skipWaiting()})())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE&&k.startsWith("sqe1-"))await caches.delete(k);await self.clients.claim()})())});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.includes("/audio/"))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(e.request,{ignoreSearch:true})||(e.request.mode==="navigate"?await c.match("index.html"):null);if(hit)return hit;
  try{const r=await fetch(e.request);if(r.ok&&u.pathname.match(/\/data\/FLK[12]-\d\d\.json$/))c.put(e.request,r.clone());return r}catch(err){return new Response("Offline",{status:503})}})())});
/* Answers from the PC arrive inside a notification and are stored even while the app is closed. The page reads them when it opens. */
self.addEventListener("push",e=>{e.waitUntil((async()=>{let title="SQE1 Mock Practice",body="New answers are waiting. Open the app with a connection to fetch them.";
 try{const d=e.data.json(),p=d.p&&d.p[0];const c=await caches.open("sqe-push");await c.put("latest",new Response(JSON.stringify(d),{headers:{"Content-Type":"application/json"}}));
  for(const w of await self.clients.matchAll({type:"window",includeUncontrolled:true}))w.postMessage("sqe-push");
  if(p){const m=p.id.match(/^(FLK[12])-(\d\d)-(s1|s2|full)-/),k=+m[2],done=p.a.replace(/-/g,"").length,all=m[3]==="full"?170:85;
   title=d.kind==="setup"?"Phone updates are on":"Your phone is up to date";
   body=m[1]+" Mock "+String(k>10?k-10:k).padStart(2,"0")+(k>10?" (new)":"")+(m[3]==="full"?"":", Session "+m[3][1])+": "+(p.d?"finished":done+" of "+all+" answered")+". Saved on this phone."}
  else{title="Phone updates are on";body="Answers from your PC will be saved here."}}catch(err){}
 await self.registration.showNotification(title,{body,icon:"icon-192.png",tag:"answers"})})())});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil((async()=>{const w=(await self.clients.matchAll({type:"window",includeUncontrolled:true}))[0];if(w)return w.focus();return self.clients.openWindow("./")})())});
