// Service worker: permite instalar la app, funcionar sin conexion
// y mostrar notificaciones.
const CACHE = 'adviento-v1'

self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((claves) => Promise.all(claves.filter((c) => c !== CACHE).map((c) => caches.delete(c))))
      .then(() => self.clients.claim()),
  )
})

// Red primero; si no hay conexion, lo ultimo guardado.
self.addEventListener('fetch', (e) => {
  const { request } = e
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  e.respondWith(
    fetch(request)
      .then((resp) => {
        const copia = resp.clone()
        caches.open(CACHE).then((c) => c.put(request, copia))
        return resp
      })
      .catch(() => caches.match(request).then((r) => r || caches.match('/'))),
  )
})

// Notificaciones enviadas por push desde un servidor (si se configura).
self.addEventListener('push', (e) => {
  const datos = e.data ? e.data.json() : {}
  e.waitUntil(
    self.registration.showNotification(datos.titulo || 'Puerta nueva', {
      body: datos.texto || 'Ya puedes abrir la de hoy.',
      icon: '/favicon.svg',
      tag: datos.tag || 'adviento',
    }),
  )
})

self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ventanas) => {
      const abierta = ventanas.find((v) => 'focus' in v)
      return abierta ? abierta.focus() : self.clients.openWindow('/')
    }),
  )
})
