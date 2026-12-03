/* 3P Manager PWA service worker - GitHub Pages project-site safe */
const CACHE_NAME = "3p-manager-shell-v3";
const BASE_URL = new URL("./", self.registration.scope);
const INDEX_URL = new URL("index.html", BASE_URL).href;
const APP_ROOT_URL = BASE_URL.href;
const MANIFEST_URL = new URL("manifest.webmanifest", BASE_URL).href;
const ICON_URL = new URL("icon.svg", BASE_URL).href;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll([APP_ROOT_URL, INDEX_URL, MANIFEST_URL, ICON_URL]);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("3p-manager-shell-") && key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.mode === "navigate" && url.href.startsWith(BASE_URL.href)) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(INDEX_URL, response.clone());
        }
        return response;
      } catch (error) {
        return (await caches.match(INDEX_URL)) || (await caches.match(APP_ROOT_URL)) ||
          new Response("Không thể kết nối. Vui lòng kiểm tra Internet và thử lại.", {
            status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
      }
    })());
  }
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if ("focus" in client) return client.focus();
    }
    if (self.clients.openWindow) return self.clients.openWindow(APP_ROOT_URL);
  })());
});
