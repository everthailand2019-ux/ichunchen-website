/* 離線快取：頁面、站點與資料卡。天氣和街道底圖不快取，避免顯示過期警示。 */
const V = "ccr-45c8fbdcb599", FILES = ["./", "config.json", "mascot-sm.webp", "manifest.webmanifest", "content/journey.json", "content/ltc.json", "content/stations.json", "content/districts.json", "content/res.json"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("ccr-") && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  /* 先上網拿新的，拿不到才用快取 */
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request.mode === "navigate" ? "./" : e.request, c)); } return r; })
    .catch(() => caches.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});
