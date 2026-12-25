const CACHE_NAME = 'ghost-eye-site-v23';
const APP_ROOT = new URL('./', self.location.href);
const OFFLINE_PAGE_URL = new URL('./404.html', APP_ROOT);
const OFFLINE_REDIRECT_URL = new URL('./404.html?offline=1', APP_ROOT);
const APP_FILES = [
  './index.html',
  './404.html',
  './manifest.json',
  './site.js',
  './downloads/release-info.json',
  './pages.css',
  './privacy/',
  './license/',
  './disclaimer/',
  './what-changes/',
  './restore-backup/',
  './security/',
  './download-verification/',
  './verify/',
  './verify/verify.css',
  './verify/verify.js',
  './images/license-premium-seal.webp',
  './installation/',
  './icons/favicon-16x16.png',
  './icons/favicon-32x32.png',
  './icons/Ghost-Eye.ico',
  './icons/roster-icon-192.png',
  './icons/roster-icon-512.png',
  './icons/VERIFIED.png',
  './icons/UNVERIFIED.png',
  './favicon.ico'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(
    APP_FILES.map((path) => new Request(new URL(path, APP_ROOT), { cache: 'reload' }))
  )));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith('ghost-eye-site-') && key !== CACHE_NAME)
      .map((key) => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  const requestUrl = new URL(request.url);
  const downloadsPath = new URL('./downloads/', APP_ROOT).pathname;
  if (requestUrl.pathname.startsWith(downloadsPath) && /\.(exe|zip)$/i.test(requestUrl.pathname)) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then((response) => {
      if (!response.ok) return response;
      return caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()).then(() => response));
    }).catch(async () => {
      if (requestUrl.pathname === OFFLINE_PAGE_URL.pathname) {
        return (await caches.match(OFFLINE_PAGE_URL.href)) || Response.error();
      }
      return Response.redirect(OFFLINE_REDIRECT_URL.href, 302);
    }));
    return;
  }

  event.respondWith(caches.match(request).then((cached) => {
    if (cached) return cached;
    return fetch(request).then((response) => {
      if (!response.ok) return response;
      return caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()).then(() => response));
    });
  }));
});
