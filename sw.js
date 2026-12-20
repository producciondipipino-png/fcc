/* Service worker de la app de FCC.
   Su único trabajo es dejar la app instalable y que abra sin conexión.

   Estrategia: SIEMPRE primero la red, y lo guardado solo como respaldo
   cuando no hay señal. Es a propósito: el día del evento nadie puede
   quedarse viendo una cartelera vieja porque el teléfono prefirió su
   copia guardada. En el gimnasio la señal es mala, y por eso igual
   guardamos todo, para que la app abra aunque la red falle. */

const CACHE = 'fcc-v1';

const BASE = [
  './',
  './index.html',
  './manifest.json',
  './data/evento.json',
  './data/noticias.json',
  './data/peleadores.json',
  './img/logo-fcc.webp',
  './img/icono-192.webp',
];

self.addEventListener('install', e => {
  self.skipWaiting();
  // Si algún archivo falla no se cae la instalación entera.
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(BASE.map(u => c.add(u).catch(() => {}))))
      .catch(() => {})
  );
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const llaves = await caches.keys();
    await Promise.all(llaves.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch { return; }
  // YouTube, las tipografías de Google y cualquier otro dominio pasan
  // derecho: no los tocamos ni los guardamos.
  if (url.origin !== self.location.origin) return;

  e.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === 'basic'){
        const copia = res.clone();
        caches.open(CACHE).then(c => c.put(req, copia)).catch(() => {});
      }
      return res;
    } catch (err) {
      const guardado = await caches.match(req, { ignoreSearch: true });
      if (guardado) return guardado;
      if (req.mode === 'navigate'){
        const inicio = await caches.match('./index.html', { ignoreSearch: true });
        if (inicio) return inicio;
      }
      throw err;
    }
  })());
});

// Permite forzar la actualización desde la página si hiciera falta.
self.addEventListener('message', e => {
  if (e.data === 'actualizar') self.skipWaiting();
});
