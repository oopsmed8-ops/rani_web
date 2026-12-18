/* Rani Hna service worker — offline shell + smart image cache. Never touches /api/ (handled by net.js). */
const VERSION = 'rh-v4-2';
const SHELL = 'rh-shell-' + VERSION, IMG = 'rh-img-v1', MAX_IMG = 160;
const SHELL_FILES = ['/', '/web/styles.css', '/web/brand-refresh.css', '/web/home-premium.css', '/web/layout-guard.css', '/web/ui-v4.css', '/web/experience.css',
  '/web/net.js', '/web/app.js', '/web/storefront.js', '/web/experience.js', '/web/i18n.js', '/web/ui.js', '/web/theme-ui.js', '/web/assets/rani-hna-logo.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => Promise.all(SHELL_FILES.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('rh-shell-') && k !== SHELL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

function networkFirst(req, ms) {
  return new Promise(resolve => {
    let settled = false;
    const fallback = () => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('/')).then(r => { if (!settled) { settled = true; resolve(r || Response.error()); } });
    const timer = setTimeout(fallback, ms);
    fetch(req).then(res => {
      clearTimeout(timer);
      if (res && res.ok) { const copy = res.clone(); caches.open(SHELL).then(c => c.put(req, copy)); }
      if (!settled) { settled = true; resolve(res); }
    }).catch(() => { clearTimeout(timer); fallback(); });
  });
}
async function trim(cache) {
  const keys = await cache.keys();
  if (keys.length > MAX_IMG) await Promise.all(keys.slice(0, keys.length - MAX_IMG).map(k => cache.delete(k)));
}
function imageCacheFirst(req) {
  return caches.open(IMG).then(cache => cache.match(req).then(hit => {
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) { cache.put(req, res.clone()).then(() => trim(cache)); } return res; });
    return hit || net;
  }));
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.startsWith('/api/') && !/^\/api\/(uploads|files|img)/.test(url.pathname)) return;
  if (req.mode === 'navigate' || (url.origin === location.origin && (url.pathname === '/' || url.pathname.startsWith('/web/')))) {
    e.respondWith(networkFirst(req, 3500)); return;
  }
  if (req.destination === 'image' || /\/(uploads|media)\//.test(url.pathname) || /\.(png|jpe?g|webp|gif|avif|svg)(\?|$)/i.test(url.pathname)) e.respondWith(imageCacheFirst(req));
});
