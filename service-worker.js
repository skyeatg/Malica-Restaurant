/**
 * service-worker.js — minimal offline cache for the app shell.
 * Bump CACHE_NAME whenever you deploy new assets so old caches are cleared.
 */
const CACHE_NAME = 'malica-v1';
const APP_SHELL = [
  '/',
  '/index.html',
  '/css/style.css',
  '/css/animations.css',
  '/css/responsive.css',
  '/js/translations.js',
  '/js/menu.js',
  '/js/cart.js',
  '/js/darkmode.js',
  '/js/cursor.js',
  '/js/booking.js',
  '/js/delivery.js',
  '/js/animations.js',
  '/js/app.js',
  '/manifest.json'
];

self.addEventListener('install', (event)=>{
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).catch(()=>{})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event)=>{
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event)=>{
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(cached =>
      cached || fetch(event.request).catch(()=> caches.match('/index.html'))
    )
  );
});