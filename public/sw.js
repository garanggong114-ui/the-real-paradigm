/* The Real Paradigm — offline-first service worker.
   All content is local (no external fonts/images/APIs), so caching the
   app shell + pages makes the whole learning app work without internet. */
const VERSION = "paradigm-v2-search";
const PAGES = [
  "/", "/assistant", "/ai", "/basics", "/commands", "/machine-learning",
  "/technology", "/future", "/learn", "/study", "/about",
];
const CORE = [...PAGES, "/offline.html", "/manifest.webmanifest", "/icon.svg", "/icon-192.png", "/icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION).then(async (cache) => {
      // Cache one by one so a single failure never blocks offline install.
      await Promise.allSettled(CORE.map((url) => cache.add(url)));
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // nothing external is needed

  // Page navigations: network first (fresh when online), cache/offline page when not.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(request, copy));
          return res;
        })
        .catch(async () => {
          const cache = await caches.open(VERSION);
          return (await cache.match(request, { ignoreSearch: true }))
            || (await cache.match(url.pathname))
            || (await cache.match("/offline.html"));
        })
    );
    return;
  }

  // Static assets & Next.js data (/_next/, RSC payloads, icons):
  // cache first for speed/offline, refresh in the background when online.
  event.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const cached = await cache.match(request, { ignoreSearch: false });
      const network = fetch(request)
        .then((res) => {
          if (res.ok) cache.put(request, res.clone());
          return res;
        })
        .catch(() => null);
      if (cached) {
        event.waitUntil(network.catch(() => {}));
        return cached;
      }
      const res = await network;
      if (res) return res;
      // Offline and not cached: for RSC/page-data requests, serve the page HTML
      // so the browser can do a full load from cache on next navigation.
      if (url.searchParams.has("_rsc")) {
        const page = await cache.match(url.pathname);
        if (page) return page;
      }
      return new Response("", { status: 504, statusText: "Offline and not cached" });
    })
  );
});
