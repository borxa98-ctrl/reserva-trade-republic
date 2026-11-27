/* Service worker de "Reserva · Autopréstamos".
 * Guarda en el dispositivo todos los archivos de la app para que funcione sin conexión.
 * No toca los datos del usuario (viven en localStorage) y solo atiende archivos de su propio origen. */
'use strict';

var VERSION = 'rtr-v3';   // súbelo cuando cambies archivos de la app
var ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'vendor/chart.umd.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(VERSION)
      .then(function (cache) { return cache.addAll(ASSETS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k.indexOf('rtr-') === 0 && k !== VERSION; })
                               .map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

// Primero la copia local (abre al instante y sin red); si hay conexión, la renueva en segundo plano.
self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      var refresh = fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          var copy = res.clone();
          caches.open(VERSION).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return null; });

      if (hit) { event.waitUntil(refresh); return hit; }
      return refresh.then(function (res) {
        if (res) return res;
        if (req.mode === 'navigate') return caches.match('index.html');
        return Response.error();
      });
    })
  );
});
