const CACHE = "mirstudy-econ-tg161226-56f7f72a";
const FILES = ["index.html", "404.html", "assets/index-77c5332a.js", "assets/re11-warmup-161226.js", "assets/index-c2824091.css", "favicon.svg", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "manifest.webmanifest", "tg-web-app.js", "re11-diagnostic.html"];


// §12.5 · 14.12.2026. A downloaded release is not an accepted release.
const PREFIX="mirstudy-econ-", META="ms-econ-choice-v1", KEY="accepted-release";
const here=name=>new URL(name,self.registration.scope).href;
async function choice(){
 const r=await (await caches.open(META)).match(here(KEY));
 return r?await r.text():null;
}
async function remember(name){
 await (await caches.open(META)).put(here(KEY),new Response(name));
}
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const names=await caches.keys();
 const old=(await choice())||names.filter(n=>n.startsWith(PREFIX)&&n!==CACHE).pop();
 const fresh=await caches.open(CACHE);
 // A release of the updater alone should not need a second download of the lesson bundle.
 const prior=old&&old!==CACHE&&names.includes(old)?await caches.open(old):null;
 const files=[];
 for(const file of FILES){
  const cached=prior&&/^assets\/index-[a-f0-9]{8}\.js$/.test(file)&&await prior.match(here(file));
  if(cached&&cached.ok&&cached.url===here(file))await fresh.put(here(file),cached);
  else files.push(new Request(here(file),{cache:"reload"}));
 }
 await fresh.addAll(files);
 const html=await (await fresh.match(here("index.html"))).text();
 if(!html.includes('name="mirstudy-release" content="'+CACHE.slice(PREFIX.length)+'"'))throw Error("Incomplete release");
 if(!await choice())await remember(old||CACHE);
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 const active=await choice();
 await Promise.all((await caches.keys()).filter(n=>n.startsWith(PREFIX)&&n!==active&&n!==CACHE).map(n=>caches.delete(n)));
 await self.clients.claim();
})()));
self.addEventListener('message',e=>{
 if(!e.ports[0]||!['check','accept'].includes(e.data?.msRelease))return;
 e.waitUntil((async()=>{
  if(e.data.msRelease==='accept'&&e.data.version===CACHE)await remember(CACHE);
  e.ports[0].postMessage({version:CACHE,waiting:(await choice())!==CACHE});
 })());
});
// Runs inside both the pinned HTML and subsequent releases.
function updateNotice(){
 if(window.__msNotice)return;
 window.__msNotice=true;
 let waiting='',busy=false,later=false,approved=false;
 let probing=false,lastProbe=-Infinity,retryTimer=0,retries=0;
 // Telegram may activate the Mini App without changing document.visibilityState.
 async function probe(){
  if(document.hidden||approved||busy||probing)return;
  probing=true;
  try{
   await check();
   if(performance.now()-lastProbe<4000||!navigator.onLine)return;
   const reg=await navigator.serviceWorker?.getRegistration();
   if(!reg||reg.installing)return;
   lastProbe=performance.now();
   await reg.update();
  }catch{}finally{probing=false}
 }
 function resume(){void probe()}
 function send(action){
  return new Promise((ok,fail)=>{
   const sw=navigator.serviceWorker?.controller;
   if(!sw)return fail();
   const c=new MessageChannel(),timer=setTimeout(fail,4000);
   c.port1.onmessage=e=>{clearTimeout(timer);ok(e.data)};
   sw.postMessage({msRelease:action,version:waiting},[c.port2]);
  });
 }
 function paint(){
  if(!waiting||later||approved)return;
  let bar=document.querySelector('.upd');
  if(!bar){
   window.dispatchEvent(new Event('ms:updated'));
   // The app may still be mounting on a slow device.
   if(!retryTimer&&retries<12){
    retries++;
    retryTimer=setTimeout(()=>{retryTimer=0;paint()},500);
   }
   return;
  }
  clearTimeout(retryTimer);retryTimer=0;
  const action=bar.querySelector('button.btn');
  if(!action||action.dataset.notice)return;
  action.dataset.notice='1';
  const b=bar.querySelector('b'),msg=bar.querySelector('.grow span');
  if(b)b.textContent='Доступно обновление';
  if(msg)msg.textContent='Тренажёр обновится после нажатия кнопки.';
  action.textContent='Обновить сайт';
  bar.style.flexWrap='wrap';bar.querySelector('.grow').style.flex='1 1 200px';action.style.marginLeft='auto';bar.style.maxWidth='calc(100vw - 28px)';
  const postpone=bar.querySelector('[aria-label="Позже"]');
  if(postpone){postpone.className='btn btn-sm btn-soft';postpone.textContent='Позже'}
 }
 async function check(){
  try{
   const r=await send('check');
   if(r.waiting){
    if(waiting!==r.version){later=false;retries=0}
    waiting=r.version;paint();
   }
  }catch{}
 }
 document.addEventListener('click',async e=>{
  const button=e.target.closest?.('.upd button');
  if(!button||approved)return;
  if(button.getAttribute('aria-label')==='Позже'){later=true;return}
  if(!button.matches('.btn'))return;
  e.preventDefault();e.stopImmediatePropagation();
  if(busy)return;
  busy=true;
  try{
   const r=await send('accept');
   if(r.waiting){waiting=r.version;throw Error()}
   approved=true;
   button.click(); // existing trainer flushes progress, then reloads
  }catch{
   busy=false;button.textContent='Повторить обновление';
  }
 },true);
 function ready(){
  new MutationObserver(()=>{if(waiting&&!later&&document.querySelector('.upd'))paint()}).observe(document.body,{subtree:true,childList:true});
  try{window.Telegram?.WebApp?.onEvent?.('activated',resume)}catch{}
  check();setTimeout(check,1200);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
 navigator.serviceWorker?.addEventListener('controllerchange',check);
 window.addEventListener('pageshow',resume);
 window.addEventListener('online',resume);
 window.addEventListener('focus',resume);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
 setInterval(resume,120000);
}
self.addEventListener("fetch",event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=="GET"||!u.href.startsWith(self.registration.scope))return;
 const rel=u.pathname.slice(new URL(self.registration.scope).pathname.length);
 const file=rel||"index.html";
 // Keep the pinned bundle available offline until the reader accepts the release.
 const bundle=/^assets\/(?:index-[0-9a-f]{8}|re11-warmup-\d+)\.js$/.test(file);
 if(!FILES.includes(file)&&!bundle&&req.mode!=="navigate")return;
 event.respondWith((async()=>{
  const selected=await choice()||CACHE;
  const cache=await caches.open(selected);
  const target=FILES.includes(file)||bundle?file:"index.html";
  const response=await cache.match(here(target));
  if(!response)return fetch(req);
  if(target!=="index.html"&&target!=="404.html")return response;
  const raw=await response.text();
  // Keep the accepted HTML and lesson assets. Only the release prompt belongs to this worker.
  const notice='<script id="ms-release-notice">('+updateNotice.toString()+')();</script>';
  const content=raw.includes('id="ms-release-notice"')
   ?raw.replace(/<script id="ms-release-notice">[\s\S]*?<\/script>/,()=>notice)
   :raw.replace('<head>',()=>'<head>'+notice);
  return new Response(content,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}});
 })());
});
