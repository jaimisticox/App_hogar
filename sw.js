/* App Hogar · modo sin conexión de la página instalable.
   Solo guarda esta cáscara (página, íconos y manifiesto). Los datos siempre vienen de Apps Script. */
var CACHE = 'apphogar-pwa-v3';
var ARCHIVOS = ['./', './index.html', './manifest.webmanifest', './iconos-app-hogar/icons/icon-192.png', './iconos-app-hogar/icons/icon-512.png', './iconos-app-hogar/icons/apple-touch-icon.png', './iconos-app-hogar/icons/favicon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARCHIVOS.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Primero la red (para recibir cambios al tiro); si no hay conexión, la copia guardada.
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  /* no-cache: siempre pregunta a GitHub si hay una versión nueva (si no cambió, responde rápido sin bajarla de nuevo) */
  e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function (r) {
    var copia = r.clone();
    caches.open(CACHE).then(function (c) { c.put(e.request, copia); });
    return r;
  }).catch(function () {
    return caches.match(e.request).then(function (r) { return r || caches.match('./index.html'); });
  }));
});
