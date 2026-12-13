self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||/googleapis\.com/.test(u.host))return;
 e.respondWith(caches.open("g1").then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
  const net=fetch(r).then(x=>{if(x.ok||x.type==="opaque")c.put(r,x.clone());return x}).catch(()=>hit);
  return hit||net}))});
