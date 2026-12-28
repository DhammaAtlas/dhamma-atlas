const CACHE_NAME = "dhammaatlas-portal-v11";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./styles.css",
  "./portal.js",
  "./icon.svg",
  "./manifest.webmanifest",
  "./stats.json",
  "./search-index.json",
  "./llms.txt",
  "./verify/",
  "./verify/index.html",
  "./verify/verify.js",
  "./verify/misattributions.json",
  "./daily/",
  "./daily/index.html",
  "./daily/daily.js",
  "./developers/",
  "./developers/index.html",
  "./developers/developers.js",
  "./pathways/",
  "./pathways/index.html",
  "./pathways/pathways.js",
  "./pathways/pathways.json",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-first for HTML & JSON (fresh release stats when online, instant offline fallback).
// Cache-first for static CSS/JS/SVG assets with background revalidation.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes("/legacy-reader/")) return;

  const isFreshFirst =
    event.request.mode === "navigate" ||
    url.pathname.endsWith(".json") ||
    url.pathname.endsWith(".txt") ||
    url.pathname.endsWith(".html");

  if (isFreshFirst) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(event.request).then((hit) => hit || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
