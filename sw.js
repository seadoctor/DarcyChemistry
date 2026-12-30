const CACHE_NAME = "atomforge-ks3-chem-v3-closedbook";
const ASSETS = [
  "./", "./index.html", "./manifest.json", "./icon.svg", "./css/styles.css",
  "./data/syllabus.js", "./data/periodic.js", "./data/terms.js", "./data/questions.js", "./data/writing.js",
  "./js/storage.js", "./js/svgs.js", "./js/views-dashboard.js", "./js/views-terms.js",
  "./js/views-labs.js", "./js/views-practice.js", "./js/views-writing.js", "./js/views-analytics.js", "./js/app.js"
];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(res => { const cl = res.clone(); caches.open(CACHE_NAME).then(c => c.put(e.request, cl)); return res; }).catch(() => caches.match(e.request)));
});
