const CACHE_NAME = 'stylora-shell-v5';
const APP_SHELL = ['/', '/manifest.webmanifest', '/admin-manifest.webmanifest', '/stylora-icon.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(APP_SHELL.map(async (url) => {
      const response = await fetch(url, { cache: 'reload' });
      if (response.ok) await cache.put(url, response);
    }));
    try {
      const manifestResponse = await fetch('/.vite/manifest.json', { cache: 'reload' });
      if (manifestResponse.ok) {
        const manifest = await manifestResponse.json();
        const assets = [...new Set(Object.values(manifest).flatMap((entry) => [entry.file, ...(entry.css || []), ...(entry.assets || [])]).filter(Boolean))];
        await Promise.allSettled(assets.map(async (asset) => {
          const url = asset.startsWith('/') ? asset : '/' + asset;
          const response = await fetch(url, { cache: 'reload' });
          if (response.ok) await cache.put(url, response);
        }));
      }
    } catch { /* Keep the app shell installable if asset pre-caching is unavailable. */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith('stylora-shell-') && key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put('/', response.clone());
        return response;
      } catch {
        return (await cache.match('/')) || Response.error();
      }
    })());
    return;
  }

  if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/.vite/') || url.pathname === '/manifest.webmanifest' || url.pathname === '/admin-manifest.webmanifest' || url.pathname === '/stylora-icon.svg') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    })());
  }
});
