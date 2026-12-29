// Service Worker: legt alle Dateien der App beim Installieren in den Cache, danach läuft sie offline.
// Er lädt nichts von fremden Servern und sendet nichts. Fotos und Dienste werden nie hier verarbeitet.
// app- = Cache-Name älterer Versionen dieser App. Eigener Präfix: github.io teilt sich den Speicher mit anderen Seiten desselben Kontos, deren Caches bleiben unangetastet.
const VERSION = 'dienstplan-app-78e9d2a24906';
const FILES = ["./", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "manifest.webmanifest", "tess/LICENSE-tesseract-core.txt", "tess/LICENSE-tesseract.js.txt", "tess/deu.traineddata.gz", "tess/tesseract-core-lstm.wasm.js", "tess/tesseract-core-relaxedsimd-lstm.wasm.js", "tess/tesseract-core-simd-lstm.wasm.js", "tess/tesseract.min.js", "tess/worker.min.js"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith('dienstplan-') || k.startsWith('app-')) && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // fremde Adressen nicht anfassen
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
