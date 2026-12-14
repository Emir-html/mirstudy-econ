const CACHE = "mirstudy-econ-d11021412602";
const FILES = ["index.html", "404.html", "assets/index-52e46d93.js", "assets/index-c2824091.css", "favicon.svg", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "manifest.webmanifest", "tg-web-app.js", "re11-diagnostic.html"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) =>
    cache.addAll(FILES.map((file) => new Request(file, { cache: "reload" })))
  ).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith("mirstudy-econ-") && key !== CACHE)
      .map((key) => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(fetch(request, { cache: "reload" }).catch(async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(new URL(request.url).pathname === new URL("re11-diagnostic.html", self.registration.scope).pathname ? "re11-diagnostic.html" : "index.html")) || Response.error();
    }));
    return;
  }

  event.respondWith(caches.open(CACHE).then(async (cache) =>
    (await cache.match(request)) || fetch(request)
  ));
});
