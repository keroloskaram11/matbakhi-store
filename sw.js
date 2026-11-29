// Minimal service worker: lets the site install as an app. It never caches data or pages, so prices, stock and orders are always live.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).catch(() => new Response('<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;text-align:center;padding:60px 20px"><h2>لا يوجد اتصال بالإنترنت</h2><p>افتح التطبيق تاني لما النت يرجع.</p></body></html>', { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } })));
});
