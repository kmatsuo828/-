// Never cache user data or API responses.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.mode==='navigate' && url.origin===self.location.origin &&
     url.pathname===new URL('zaiko-kanri.html',self.registration.scope).pathname){
    event.respondWith(fetch(event.request,{cache:'no-cache'}).catch(()=>new Response(
      '<meta charset="UTF-8"><meta name="viewport" content="width=device-width">通信できません。接続後に<button onclick="location.reload()">再読み込み</button>',
      {headers:{'Content-Type':'text/html;charset=utf-8'}})));
  }
});
