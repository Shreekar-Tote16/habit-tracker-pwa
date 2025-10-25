// ✅ Service Worker using Workbox

importScripts('https://storage.googleapis.com/workbox-cdn/releases/6.5.4/workbox-sw.js');

if (workbox) {
  console.log(`Workbox is loaded 🎉`);

  // Cache app shell
  workbox.routing.registerRoute(
    ({ request }) => request.destination === 'document' || request.destination === 'script' || request.destination === 'style' || request.destination === 'image' || request.destination === 'font',
    new workbox.strategies.StaleWhileRevalidate({
      cacheName: 'app-cache',
    })
  );

  // Cache API responses (if any)
  workbox.routing.registerRoute(
    ({ url }) => url.origin === self.location.origin,
    new workbox.strategies.NetworkFirst({
      cacheName: 'api-cache',
    })
  );
} else {
  console.log(`Workbox didn't load 😢`);
}
