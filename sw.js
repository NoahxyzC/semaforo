// Guarda la app para que funcione sin internet.
// Cambiá VERSION cada vez que subas cambios.
const VERSION = "semaforo-v3";
const ARCHIVOS = [
  "./", "index.html", "manifest.webmanifest",
  "fonts/fonts.css",
  "fonts/archivo-latin-400-normal.woff2", "fonts/archivo-latin-600-normal.woff2",
  "fonts/archivo-latin-700-normal.woff2", "fonts/archivo-black-latin-400-normal.woff2",
  "icons/icon-192.png", "icons/icon-512.png", "icons/favicon.png"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Primero intenta internet (para recibir mejoras); si no hay, usa lo guardado.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copia = r.clone();
      caches.open(VERSION).then(c => c.put(e.request, copia));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
// Al tocar una notificación, abre o enfoca la app.
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then(cs =>
    cs.length ? cs[0].focus() : self.clients.openWindow("./")));
});
