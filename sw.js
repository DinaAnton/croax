// CROAX service worker — precaches the whole app so every local tool works offline.
const CACHE = 'croax-v1-53e26fa3';
const ASSETS = [
 "./",
 "icons/apple-touch-icon.png",
 "icons/favicon-32.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/maskable-192.png",
 "icons/maskable-512.png",
 "manifest.webmanifest",
 "vendor/JsBarcode.all.min.js",
 "vendor/exif.min.js",
 "vendor/fonts/bangers-latin-400-normal.woff2",
 "vendor/fonts/fonts.css",
 "vendor/fonts/inter-latin-400-normal.woff2",
 "vendor/fonts/inter-latin-500-normal.woff2",
 "vendor/fonts/inter-latin-600-normal.woff2",
 "vendor/fonts/pacifico-latin-400-normal.woff2",
 "vendor/fonts/playfair-display-latin-700-normal.woff2",
 "vendor/fonts/space-mono-latin-400-normal.woff2",
 "vendor/fonts/space-mono-latin-700-normal.woff2",
 "vendor/gif.js",
 "vendor/gif.worker.js",
 "vendor/js-yaml.min.js",
 "vendor/jszip.min.js",
 "vendor/lame.min.js",
 "vendor/mammoth.browser.min.js",
 "vendor/marked.min.js",
 "vendor/pdf-lib.min.js",
 "vendor/pdf.min.js",
 "vendor/pdf.worker.min.js",
 "vendor/qrcode.min.js",
 "vendor/tesseract.min.js",
 "vendor/tesseract/eng.traineddata.gz",
 "vendor/tesseract/tesseract-core-lstm.wasm.js",
 "vendor/tesseract/tesseract-core-simd-lstm.wasm.js",
 "vendor/tesseract/worker.min.js",
 "vendor/xlsx.full.min.js"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('croax-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // live-data tools (currency, IP...) go straight to the network
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => req.mode === 'navigate' ? caches.match('./') : Response.error()))
  );
});
