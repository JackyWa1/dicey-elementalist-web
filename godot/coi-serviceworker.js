// Cross-origin isolation for GitHub Pages (COOP/COEP via service worker).
if (typeof window === 'undefined') {
  self.addEventListener('install', () => self.skipWaiting());
  self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
  self.addEventListener('fetch', (e) => {
    if (e.request.cache === 'only-if-cached' && e.request.mode !== 'same-origin') return;
    e.respondWith(fetch(e.request).then((r) => {
      if (r.status === 0) return r;
      const headers = new Headers(r.headers);
      headers.set('Cross-Origin-Opener-Policy', 'same-origin');
      headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
      headers.set('Cross-Origin-Resource-Policy', 'cross-origin');
      return new Response(r.body, {status: r.status, statusText: r.statusText, headers});
    }).catch((err) => console.error(err)));
  });
} else if ('serviceWorker' in navigator && !window.crossOriginIsolated) {
  navigator.serviceWorker.register(window.document.currentScript.src).then((reg) => {
    if (reg.active && !navigator.serviceWorker.controller) window.location.reload();
  }).catch((err) => console.error('COI service worker failed', err));
}
