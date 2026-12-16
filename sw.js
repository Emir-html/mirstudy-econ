const CACHE = "mirstudy-econ-academy161226-3fd66ef6";
const FILES = ["index.html", "404.html", "assets/index-26b7d83a.js", "assets/study-32eeb4a6.js", "assets/navigation-161226-c7ca84f9.js", "assets/re11-warmup-161226.js", "assets/index-c2824091.css", "favicon.svg", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "manifest.webmanifest", "tg-web-app.js", "re11-diagnostic.html"];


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
  if(e.data.msRelease==='accept'&&e.data.version===CACHE){
   await remember(CACHE);
   await (await caches.open(META)).put(here('explicit-choice'),new Response(CACHE));
  }
  e.ports[0].postMessage({version:CACHE,waiting:(await choice())!==CACHE});
 })());
});
// Runs inside both the pinned HTML and subsequent releases.
function updateNotice(){
 if(window.__msNotice)return;
 window.__msNotice=true;
 const prefix='mirstudy-econ-',meta=k=>document.querySelector('meta[name="mirstudy-'+k+'"]')?.content;
 const visible=()=>meta('release'),controller=()=>navigator.serviceWorker?.controller;
 let target='',busy=false,approved=false,later=0,checking=false,last=-Infinity,timer=0;
 function message(action){
  return new Promise((ok,fail)=>{
   const sw=controller();if(!sw)return fail();
   const c=new MessageChannel(),timeout=setTimeout(fail,4000);
   c.port1.onmessage=e=>{clearTimeout(timeout);ok(e.data)};
   sw.postMessage({msRelease:action,version:target},[c.port2]);
  });
 }
 // Existing native button saves progress and reloads. Always use that handler.
 window.addEventListener('ms:updated',event=>{
  if(!target||later||approved)event.stopImmediatePropagation();
 },true);
 function draw(){
  if(!target||approved||!document.body)return;
  const again=document.getElementById('ms-offer-again');
  if(later){
   const hero=document.querySelector('.pf-hero');
   if(hero&&!again){
    const button=document.createElement('button');
    button.type='button';button.className='btn btn-sm btn-soft';button.id='ms-offer-again';
    button.textContent='Доступно обновление · открыть';
    button.onclick=()=>{later=0;button.remove();draw()};
    hero.after(button);
   }
   return;
  }
  again?.remove();
  if(!document.querySelector('#root main')||document.querySelector('#ms-splash,.onb-overlay,[aria-modal="true"],.ms-warm.mw-in-progress'))return;
  const bar=document.querySelector('.upd');
  if(!bar){
   if(!timer){
    timer=setTimeout(()=>{timer=0;draw()},550);
    window.dispatchEvent(new Event('ms:updated'));
   }
   return;
  }
  const install=bar.querySelector('button.btn-primary'),postpone=bar.querySelector('[aria-label="Позже"]');
  if(!install||!postpone||bar.dataset.release===target)return;
  bar.dataset.release=target;
  const title=bar.querySelector('b'),msg=bar.querySelector('.grow span');
  if(title)title.textContent='Доступно обновление';
  if(msg)msg.textContent=window.__msOffered?.version===target.slice(prefix.length)?meta('release-note'):'Установи новую версию сейчас или продолжай в текущей.';
  install.textContent='Обновить сайт';
  postpone.className='btn btn-sm btn-ghost';postpone.textContent='Позже';
  bar.style.cssText='display:grid;grid-template-columns:1fr 1fr;width:min(390px,calc(100vw - 28px));top:calc(max(var(--safe-t,0px),env(safe-area-inset-top,0px)) + 12px);padding:16px;gap:12px 8px;z-index:96;border-radius:22px;max-height:calc(100dvh - var(--safe-t,0px) - 24px);overflow:auto';
  const icon=bar.querySelector('.upd-ic');if(icon)icon.style.display='none';
  const text=bar.querySelector('.grow');if(text)text.style.cssText='grid-column:1/-1;min-width:0';
  if(title)title.style.cssText='font-size:16px;display:block;margin-bottom:4px';
  if(msg)msg.style.cssText='font-size:13px;white-space:normal;line-height:1.4';
  for(const btn of [install,postpone])btn.style.cssText='min-height:44px;font-size:13px;padding:8px 4px;white-space:normal;width:100%';
  postpone.style.background='var(--surface-2)';
 }
 function offer(version){
  if(!version||version===prefix+visible())return;
  if(version!==target)later=0;
  target=version;draw();
 }
 async function check(){
  try{
   const r=await message('check');
   if(r.version!==prefix+visible() && (!window.__msOffered||r.version===prefix+window.__msOffered.version||r.waiting))offer(r.version);
  }catch{}
 }
 async function remote(){
  const rev=Number(meta('revision'));
  if(!Number.isSafeInteger(rev)||!rev)return;
  const ac=new AbortController(),timeout=setTimeout(()=>ac.abort(),6500);
  try{
   const url=new URL('./release.json',location.href);
   url.searchParams.set('check',String(Math.floor(Date.now()/60000)));
   const res=await fetch(url,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:ac.signal});
   if(!res.ok)return;
   const data=await res.json();
   if(controller()||!Number.isSafeInteger(data.revision)||data.revision<=rev||
     data.revision<(window.__msOffered?.revision||0)||typeof data.version!=='string'||
     !/^[a-z0-9-]{4,64}$/.test(data.version))return;
   offer(prefix+data.version);
  }finally{clearTimeout(timeout)}
 }
 async function probe(){
  if(document.hidden||checking||approved||busy)return;
  checking=true;
  try{
   await check();
   if(!navigator.onLine||performance.now()-last<3500)return;
   last=performance.now();
   if(!controller()){await remote();return}
   const reg=await navigator.serviceWorker.getRegistration();
   if(reg&&!reg.installing)await reg.update();
   await check();
  }catch{}finally{checking=false;draw()}
 }
 function resume(){
  if(later&&Date.now()-later>60000)later=0;
  draw();void probe();
 }
 document.addEventListener('click',async e=>{
  const button=e.target.closest?.('.upd button');
  if(!button||approved||!target)return;
  if(button.getAttribute('aria-label')==='Позже'){
   if(busy){e.preventDefault();e.stopImmediatePropagation();return}
   later=Date.now();return;
  }
  if(!button.matches('.btn-primary'))return;
  e.preventDefault();e.stopImmediatePropagation();
  if(busy)return;
  busy=true;
  const selected=target;
  try{
   if(controller()){
    const r=await message('accept');
    if(r.waiting||r.version!==selected){offer(r.version);throw Error()}
   }else{
    const url=new URL(location.href);
    url.searchParams.set('ms_version',selected.slice(prefix.length));
    history.replaceState(history.state,'',url);
   }
   for(const name of ['localStorage','sessionStorage']){
    try{window[name].setItem('ms:release-accepted',selected.slice(prefix.length))}catch{}
   }
   approved=true;button.click();
  }catch{busy=false;button.textContent='Повторить обновление';void probe()}
 },true);
 function ready(){
  if(window.__msOffered)offer(prefix+window.__msOffered.version);
  const observer=new MutationObserver(()=>{if(target&&!approved)draw()});
  observer.observe(document.body,{subtree:true,childList:true});
  window.addEventListener('hashchange',draw);
  try{window.Telegram?.WebApp?.onEvent?.('activated',resume)}catch{}
  resume();setTimeout(check,1200);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
 navigator.serviceWorker?.addEventListener('controllerchange',check);
 window.addEventListener('pageshow',resume);
 window.addEventListener('online',resume);
 window.addEventListener('focus',resume);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)resume()});
 setInterval(probe,60000);
}
self.addEventListener("fetch",event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=="GET"||!u.href.startsWith(self.registration.scope))return;
 const rel=u.pathname.slice(new URL(self.registration.scope).pathname.length);
 const file=rel||"index.html";
 // Keep the pinned bundle available offline until the reader accepts the release.
 const bundle=/^assets\/(?:index-[0-9a-f]{8}|study-[0-9a-f]{8}|re11-warmup-\d+|navigation-\d+-[0-9a-f]{8})\.js$/.test(file);
 if(!FILES.includes(file)&&!bundle&&req.mode!=="navigate")return;
 event.respondWith((async()=>{
  const selected=await choice()||CACHE;
  const cache=await caches.open(selected);
  const target=FILES.includes(file)||bundle?file:"index.html";
  const response=await cache.match(here(target));
  if(!response){
   // A previous bundle can be chosen by the bootstrap even on a fresh WebView.
   if(!bundle)return fetch(req);
   const asset=await fetch(req);
   if(asset.ok&&asset.url===here(file))await cache.put(here(file),asset.clone());
   return asset;
  }
  if(target!=="index.html"&&target!=="404.html")return response;
  const raw=await response.text();
  // Keep the accepted HTML and lesson assets. Only the release prompt belongs to this worker.
  const explicit=await (await caches.open(META)).match(here('explicit-choice'));
  const consent=explicit&&(await explicit.text())===selected?'window.__msExplicit='+JSON.stringify(selected.slice(PREFIX.length))+';':'';
  const notice='<script id="ms-release-notice">'+consent+'('+updateNotice.toString()+')();</script>';
  const content=raw.includes('id="ms-release-notice"')
   ?raw.replace(/<script id="ms-release-notice">[\s\S]*?<\/script>/,()=>notice)
   :raw.replace('<head>',()=>'<head>'+notice);
  return new Response(content,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}});
 })());
});
