const CACHE = "mirstudy-econ-variants-1d33e974";
const FILES = ["assets/elastic-prep-3bf57073.js", "index.html", "404.html", "assets/index-1d33e974.js", "assets/re27-lessons-ccf24d45.js", "assets/atrium-42263ded.js", "assets/d0-answers-6fcdf22f.js", "assets/course-bbd1faa2.bin", "assets/vr-engine-591106bb.js", "assets/vr-track-d8140969.js", "assets/vr-solved-96c3b654.js", "assets/study-dda2d155.js", "assets/lessons-912d6cc5.js", "assets/navigation-41672a06.js", "assets/re11-warmup-16122602.js", "assets/index-c2824091.css", "favicon.svg", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "manifest.webmanifest", "tg-web-app.js", "re11-diagnostic.html"];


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
  const cached=prior&&/^assets\/(?:index-[a-f0-9]{8}\.js|course-[a-f0-9]{8}\.bin)$/.test(file)&&await prior.match(here(file));
  if(cached&&cached.ok&&cached.url===here(file))await fresh.put(here(file),cached);
  else files.push(new Request(here(file),{cache:"reload"}));
 }
 await fresh.addAll(files);
 const html=await (await fresh.match(here("index.html"))).text();
 if(!html.includes('name="mirstudy-release" content="'+CACHE.slice(PREFIX.length)+'"'))throw Error("Incomplete release");
 const course=await fresh.match(here('assets/course-bbd1faa2.bin'));
 if(!course||!course.ok||(await course.arrayBuffer()).byteLength!==5163000)throw Error('Incomplete lesson file');
 if(!await choice()||!prior)await remember(old&&names.includes(old)?old:CACHE);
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
 const motionCSS=document.createElement('style');motionCSS.id='ms-motion-style';
 motionCSS.textContent="/* МирСтади · один и тот же кадр с обеих сторон перезагрузки */\n#ms-splash.mf-stage {\n  --field:#fafaf9;--ink:#121619;--sub:#5f6b73;--rim:rgba(78,98,119,.15);\n  --glow:rgba(118,208,198,.16);--trail:#269f8d;--star:#9479d2;\n  position:fixed;inset:0;display:grid;place-items:center;overflow:hidden;\n  z-index:2147482950;isolation:isolate;text-align:center;pointer-events:auto;\n  color:var(--ink);background:var(--field);font-family:var(--font,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif);\n  transition:opacity .32s cubic-bezier(.36,0,.32,1);\n}\n:root[data-theme=dark] #ms-splash.mf-stage {\n  --field:#080a0e;--ink:#f3f5f8;--sub:#adb9c4;--rim:rgba(215,232,245,.13);\n  --glow:rgba(98,225,199,.115);--trail:#7cf2d4;--star:#cdbbff\n}\n.mf-core{position:relative;display:grid;justify-items:center;gap:12px;isolation:isolate;transform:translateY(-2vh)}\n.mf-art{height:126px;width:126px;position:relative;display:grid;place-items:center;margin-bottom:14px}\n.mf-art:before{content:\"\";position:absolute;inset:-94px;background:radial-gradient(closest-side,var(--glow),transparent);pointer-events:none}\n.mf-orbit,.mf-plane{position:absolute;inset:0;border-radius:50%}\n.mf-plane{border:1px solid var(--rim)}\n.mf-orbit{animation:mf-lap 1.36s linear infinite;animation-delay:var(--phase,0s)}\n.mf-orbit:before{content:\"\";position:absolute;inset:0;border-radius:50%;background:conic-gradient(transparent 8%,var(--star) 24%,var(--trail) 49%,transparent 50%,transparent 65%,var(--star) 85%,var(--trail));-webkit-mask:radial-gradient(closest-side,transparent calc(100% - 2px),#000 calc(100% - 1.5px));mask:radial-gradient(closest-side,transparent calc(100% - 2px),#000 calc(100% - 1.5px))}\n.mf-orbit:after{content:\"\";position:absolute;left:calc(50% - 3px);top:-2px;border-radius:100%;width:6px;height:6px;background:var(--trail);box-shadow:0 0 10px 1px var(--trail)}\n.mf-chip{position:relative;width:74px;height:74px;overflow:hidden;border-radius:22px;display:grid;place-items:center;background:linear-gradient(148deg,#22272e,#0b0d12 64%);box-shadow:inset 0 1px 1.5px #ffffff57,0 0 0 1px #ffffff0f,0 8px 26px -9px #08091561}\n.mf-chip:after{content:\"\";position:absolute;inset:-10% -55%;background:linear-gradient(110deg,transparent 34%,#ffffff24 47%,transparent 58%);animation:mf-pass 2.72s ease-in-out infinite}\n.mf-chip svg{display:block;width:60px;height:60px;grid-area:1/1}\n.mf-chip svg,.mf-plane,.mf-orbit,.mf-chip{transition:transform .39s cubic-bezier(.18,.87,.24,1.15),opacity .24s}\n.mf-done{opacity:0;transform:scale(.6) rotate(-12deg)}\n.mf-word{font:800 15px/1.2 FigtreeLogo,var(--font,system-ui);letter-spacing:.31em;padding-left:.31em}\n.mf-status{color:var(--sub);font-size:14px;line-height:20px;letter-spacing:-.02em;min-height:20px}\n.mf-stage.mf-enter{animation:mf-in .22s ease-out both}\n.mf-stage.mf-enter .mf-core{animation:mf-rise .37s cubic-bezier(.16,.88,.26,1) both}\n.mf-stage.mf-ok .mf-emblem{opacity:0;transform:scale(.6) rotate(12deg)}\n.mf-stage.mf-ok .mf-done{opacity:1;transform:none}\n.mf-stage.mf-ok .mf-plane,.mf-stage.mf-ok .mf-orbit{opacity:0}\n.mf-stage.mf-ok .mf-chip{transform:scale(1.055)}\n#ms-splash.mf-fade{opacity:0;animation:none;pointer-events:none}\n#ms-boot-fail{z-index:2147483647!important}\n@keyframes mf-lap{to{transform:rotate(1turn)}}\n@keyframes mf-pass{0%,10%{transform:translate3d(-60%,0,0)}58%,100%{transform:translate3d(60%,0,0)}}\n@keyframes mf-in{from{opacity:0}to{opacity:1}}\n@keyframes mf-rise{from{transform:translateY(0) scale(.92);opacity:0}to{transform:translateY(-2vh) scale(1);opacity:1}}\n.upd[data-release]{\n  box-sizing:border-box;overflow-x:hidden!important;isolation:isolate;\n  border:1px solid color-mix(in srgb,var(--text) 13%,transparent)!important;\n  box-shadow:0 20px 55px -17px #03081673,0 3px 8px #03081613,inset 0 1px #ffffff15;\n  background:linear-gradient(126deg,#57dfbd13,transparent 48%,#b1a3ff0f),var(--surface)!important;\n  animation:mf-drop .42s cubic-bezier(.2,.8,.21,1.03) both;\n}\n.upd[data-release] .grow{padding-left:50px;min-height:40px;position:relative}\n.upd[data-release] .grow:before{content:\"\";position:absolute;top:1px;left:0;width:38px;height:38px;border-radius:13px;\n  background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath d='M20 26V12m-5.3 5.3L20 12l5.3 5.3M29 12a12 12 0 1 1-7-3.8' fill='none' stroke='%23113032' stroke-linejoin='round' stroke-linecap='round' stroke-width='2'/%3E%3C/svg%3E\") center/34px no-repeat,linear-gradient(145deg,#c1fae6,#9dd6e0 66%,#c9bbff);\n  box-shadow:inset 0 1px 1px #fffa}\n.upd[data-release] .grow span{display:block}\n.upd[data-release] .btn{min-width:0;transition:transform .16s ease,opacity .18s ease;touch-action:manipulation}\n.upd[data-release] .btn:active{transform:scale(.965)}\n.upd[data-release] .btn-primary{box-shadow:0 4px 14px -7px rgba(134,219,206,.48)}\n.upd[data-release].mf-later{animation:mf-later .21s cubic-bezier(.4,0,.8,.45) both;pointer-events:none}\n.upd[data-release][aria-busy=true]{pointer-events:none}\n@keyframes mf-drop{0%{opacity:0;transform:translate3d(-50%,-20px,0) scale(.968)}70%{opacity:1;transform:translate3d(-50%,1px,0) scale(1)}100%{opacity:1;transform:translate3d(-50%,0,0)}}\n@keyframes mf-later{from{opacity:1;transform:translate3d(-50%,0,0)}to{opacity:0;transform:translate3d(-50%,-18px,0) scale(.976)}}\n@media(max-height:400px){.mf-art{transform:scale(.8);margin-bottom:0}.mf-core{gap:7px}.upd[data-release]{padding:10px!important;gap:6px!important}}\n@media(prefers-reduced-motion:reduce){.mf-stage,.mf-stage *,.mf-stage *:after,.upd[data-release],.upd[data-release] *{animation:none!important;transition:none!important}.mf-stage .mf-orbit{opacity:.65}}\n\nbody:has(.rh-timer,.ms-warm.mw-in-progress,.rh-timer,[aria-modal=true],.onb-overlay) .upd[data-release]{display:none!important}\n";document.head.append(motionCSS);
 const reduced=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const flag='ms:handoff-v1';
 const afterPaint=fn=>requestAnimationFrame(()=>requestAnimationFrame(fn));
 function stage(updating,enter){
  const node=document.createElement('div');
  node.id='ms-splash';node.className='mf-stage'+(enter?' mf-enter':'');
  node.setAttribute('role','status');node.setAttribute('aria-live','polite');
  node.style.setProperty('--phase','-'+(Date.now()%1360)+'ms');
  node.innerHTML='<div class="mf-core"><div class="mf-art" aria-hidden="true"><div class="mf-plane"></div><div class="mf-orbit"></div><div class="mf-chip"><svg viewBox="0 0 64 64" class="mf-emblem"><path d="M16 46V18l16 18 16-18v28" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg><svg viewBox="0 0 64 64" class="mf-done"><path d="m15 33 11 11 23-25" stroke="#91efda" fill="none" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div><div class="mf-word">MIRSTUDY</div><div class="mf-status"></div></div>';
  node.querySelector('.mf-status').textContent=updating?'Обновляем МирСтади':'Открываем тренажёр';
  document.body.append(node);
  return node
 }
 function finishStage(el){
  if(!el?.isConnected)return;
  if(reduced()){el.remove();return}
  el.classList.add('mf-fade');
  setTimeout(()=>el.remove(),335)
 }
 function saveRoute(release){
  const hash=location.hash;
  const topic=/^#\/app\/topics\/[^/?]+/.test(hash);
  const rec={release,hash,top:topic?Math.round(window.scrollY):0,time:Date.now()};
  try{sessionStorage.setItem(flag,JSON.stringify(rec))}catch{}
 }
 window.__msBootMotion=()=>{
   let item=null;
   try{item=JSON.parse(sessionStorage.getItem(flag));sessionStorage.removeItem(flag)}catch{}
   const update=item?.release===visible()&&Date.now()-item.time<120000;
   // The accepted shell supplies its intro. A pinned shell keeps its own startup.
   const intro=!reduced() && !document.hidden && window.__msEntryAnimation?.();
   const el=intro||stage(update,false);
   const abort=()=>{if(intro){if(el.isConnected)el.click()}else el.remove()};
   const started=performance.now();
   let done=false,cancelled=false;
   const touched=()=>{cancelled=true};
   const events=['pointerdown','keydown','wheel','touchstart'];
   for(const name of events)window.addEventListener(name,touched,{passive:true});
   const remove=()=>{for(const name of events)window.removeEventListener(name,touched)};
   function reveal(){
    if(done)return;
    const failure=document.getElementById('ms-boot-fail');
    const page=document.querySelector('#root main');
    if(!failure&&!page&&!(document.querySelector('#root > *')&&performance.now()-started>2800))return;
    done=true;listener.disconnect();clearTimeout(fallback);
    if(failure){remove();abort();return}
    afterPaint(()=>{
      if(update&&item.top>0&&item.hash===location.hash&&!cancelled&&document.querySelector('main .lesson')){
        window.scrollTo({top:item.top,behavior:'instant'})
      }
      remove();
      if(intro)return;
      if(update){
        el.classList.add('mf-ok');
        el.querySelector('.mf-status').textContent='Обновление готово';
        setTimeout(()=>finishStage(el),reduced()?0:580);
      }else finishStage(el)
    });
   }
   const listener=new MutationObserver(reveal);
   listener.observe(document.body,{childList:true,subtree:true});
   const fallback=setTimeout(()=>{listener.disconnect();remove();abort()},14500);
   reveal()
 };


 let target='',busy=false,approved=false,later=0,checking=false,last=-Infinity,timer=0;
 function message(action){
  return new Promise((ok,fail)=>{
   const sw=controller();if(!sw)return fail();
   const c=new MessageChannel(),timeout=setTimeout(()=>{c.port1.close();fail()},5000);
   c.port1.onmessage=e=>{clearTimeout(timeout);c.port1.close();ok(e.data)};
   sw.postMessage({msRelease:action,version:target},[c.port2]);
  });
 }
 // Existing native button saves progress and reloads. Always use that handler.
 window.addEventListener('ms:updated',event=>{
  if(!target||later||approved||busy)event.stopImmediatePropagation();
 },true);
 function draw(){
  if(!target||approved||busy||!document.body)return;
  if(!later&&document.querySelector('.upd[data-release]')?.dataset.release===target)return;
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
  if(!document.querySelector('#root main')||document.querySelector('#ms-splash,.onb-overlay,[aria-modal="true"],.ms-warm.mw-in-progress,.rh-timer'))return;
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
  if(!version||version===prefix+visible()||busy||approved)return;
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
 let pendingProbe=0;async function probe(){
  if(document.hidden||checking||approved||busy)return;
  checking=true;
  try{
   await check();
   if(!navigator.onLine)return;
   clearTimeout(pendingProbe);
   const wait=3500-(performance.now()-last);
   if(wait>0){pendingProbe=setTimeout(probe,Math.ceil(wait)+25);return}
   last=performance.now();
   if(!controller()){await remote();return}
   const reg=await navigator.serviceWorker.getRegistration();
   if(reg&&!reg.installing)await reg.update();
   await check();
  }catch{}finally{checking=false;draw()}
 }
 function resume(){
  if(!later&&!busy&&!approved&&target===prefix+visible())target='';
  if(later&&Date.now()-later>60*60*1000)later=0;
  draw();void probe();
 }
 let forwarded=null;
 document.addEventListener('click',async e=>{
  const button=e.target.closest?.('.upd button');
  if(!button||approved||!target||button===forwarded)return;
  if(button.getAttribute('aria-label')==='Позже'){
   if(busy){e.preventDefault();e.stopImmediatePropagation();return}
   e.preventDefault();e.stopImmediatePropagation();
   if(later)return;
   later=Date.now();
   const bar=button.closest('.upd');bar.classList.add('mf-later');
   const close=()=>{forwarded=button;button.click();forwarded=null;requestAnimationFrame(draw)};
   if(reduced())close();else setTimeout(close,205);
   return;
  }
  if(!button.matches('.btn-primary'))return;
  e.preventDefault();e.stopImmediatePropagation();
  if(busy)return;
  busy=true;
  const selected=target,bar=button.closest('.upd');
  bar.setAttribute('aria-busy','true');
  const overlay=stage(true,true);
  const started=performance.now();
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
   saveRoute(selected.slice(prefix.length));
   if(!reduced())await new Promise(ok=>setTimeout(ok,Math.max(0,250-(performance.now()-started))));
   approved=true;button.click();
   // An interrupted WebView navigation must not leave the reader behind an overlay.
   setTimeout(()=>{
     if(!overlay.isConnected)return;
     finishStage(overlay);bar.removeAttribute('aria-busy');busy=false;approved=false;
     button.textContent='Повторить обновление'
   },12500);
  }catch{finishStage(overlay);bar.removeAttribute('aria-busy');busy=false;button.textContent='Повторить обновление';void probe()}
 },true);
 function ready(){
  if(window.__msOffered)offer(prefix+window.__msOffered.version);
  let frame=0;
  const observer=new MutationObserver(()=>{
    if(!target||approved||busy||frame||later&&!location.hash.startsWith('#/app/profile'))return;
    frame=requestAnimationFrame(()=>{frame=0;draw()})
  });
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
 const file=rel||"index.html";if(file==="preview-re.html"||file==="MirStudy-AB.jpg")return;
 // Keep the pinned bundle available offline until the reader accepts the release.
 const bundle=/^assets\/(?:re27-lessons-[0-9a-f]{8}|atrium-[0-9a-f]{8}|index-[0-9a-f]{8}|study-[0-9a-f]{8}|elastic-prep-[0-9a-f]{8}|lessons-[0-9a-f]{8}|re11-warmup-\d+|navigation-\d+-[0-9a-f]{8})\.js$/.test(file);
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
