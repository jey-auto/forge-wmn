const CACHE = "forge-wmn-assets-20261210-1";
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./images/band-pull-apart-0.webp",
  "./images/band-pull-apart-1.webp",
  "./images/butt-lift-bridge-0.webp",
  "./images/butt-lift-bridge-1.webp",
  "./images/dead-bug-0.webp",
  "./images/dead-bug-1.webp",
  "./images/dumbbell-floor-press-0.webp",
  "./images/dumbbell-floor-press-1.webp",
  "./images/dumbbell-squat-to-a-bench-0.webp",
  "./images/dumbbell-squat-to-a-bench-1.webp",
  "./images/dumbbell-step-ups-0.webp",
  "./images/dumbbell-step-ups-1.webp",
  "./images/goblet-squat-0.webp",
  "./images/goblet-squat-1.webp",
  "./images/incline-push-up-0.webp",
  "./images/incline-push-up-1.webp",
  "./images/one-arm-dumbbell-row-0.webp",
  "./images/one-arm-dumbbell-row-1.webp",
  "./images/seated-dumbbell-press-0.webp",
  "./images/seated-dumbbell-press-1.webp",
  "./images/side-bridge-0.webp",
  "./images/side-bridge-1.webp",
  "./images/standing-dumbbell-calf-raise-0.webp",
  "./images/standing-dumbbell-calf-raise-1.webp",
  "./images/stiff-legged-dumbbell-deadlift-0.webp",
  "./images/stiff-legged-dumbbell-deadlift-1.webp"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const prefix = "forge-wmn-assets-";
    await Promise.all(keys.filter(key => key !== CACHE && (key.startsWith(prefix))).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (event.request.mode === "navigate") {
      try {
        const response = await fetch(event.request);
        if (response.ok) return response;
      } catch {}
      return (await cache.match("./index.html")) || Response.error();
    }
    return (await cache.match(event.request)) || fetch(event.request);
  })());
});
