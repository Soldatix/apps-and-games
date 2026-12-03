/* Apps & Games — QR Code Generator, PWA v1.4.0
   Public, immutable application shell only. Never cache inputs, QR content, passwords,
   contacts, navigation query parameters, third-party content or user data. */
'use strict';
const CACHE_PREFIX = 'ag-qr-code-generator-shell-';
const CACHE_NAME = `${CACHE_PREFIX}1.4.0-r9`;
const SHELL = [
  './', './manifest.webmanifest',
  './assets/css/styles.css', './assets/css/pwa.css',
  './assets/js/app.mjs', './assets/js/export-filename.mjs', './assets/js/update-check.mjs','./assets/js/version-registry.mjs', './assets/js/i18n.mjs',
  './assets/js/payload.mjs', './assets/js/renderer.mjs',
  './assets/js/vendor/qr-engine.mjs', './assets/js/pwa.mjs',
  './assets/images/mark.svg', './assets/images/social-cover.png',
  './assets/images/flags/gb.svg', './assets/images/flags/hr.svg',
  './assets/images/flags/de.svg', './assets/images/flags/it.svg',
  './assets/images/flags/es.svg', './assets/images/flags/fr.svg',
  './assets/images/pwa-192.png', './assets/images/pwa-512.png',
  './assets/images/pwa-maskable-192.png', './assets/images/pwa-maskable-512.png',
  './licenses/APACHE-2.0.txt', './licenses/MIT-QRCode-Kazuhiko-Arase.txt',
  './licenses/THIRD_PARTY_NOTICES.md'
];
const ROOT = new URL('./', self.registration.scope);
const ABSOLUTE = SHELL.map(name => new URL(name, ROOT).href);
const STATIC = new Set(ABSOLUTE.filter(x => x !== ROOT.href && x !== new URL('index.html', ROOT).href));
const ENTRY_PATHS = new Set([ROOT.pathname, new URL('index.html', ROOT).pathname]);
// Cloudflare Workers redirects /index.html to the canonical directory root.
// Never precache /index.html with redirect:'error'; cache the clean root instead.
// Only core assets block offline setup; optional preview/icon assets do not.
const REQUIRED = new Set([
  './','./assets/css/styles.css','./assets/css/pwa.css',
  './assets/js/app.mjs','./assets/js/export-filename.mjs','./assets/js/update-check.mjs','./assets/js/version-registry.mjs','./assets/js/i18n.mjs',
  './assets/js/payload.mjs','./assets/js/renderer.mjs',
  './assets/js/vendor/qr-engine.mjs','./assets/js/pwa.mjs',
  './assets/images/mark.svg',
  './assets/images/flags/gb.svg','./assets/images/flags/hr.svg',
  './assets/images/flags/de.svg','./assets/images/flags/it.svg',
  './assets/images/flags/es.svg','./assets/images/flags/fr.svg'
].map(name => new URL(name, ROOT).href));
const CORE_DIGESTS = {"./":"bfb8c60e1adc0893680de44c0c8638bdb17bb159f2b22b6a6494014666005943","./assets/css/styles.css":"9673542c1a7de18019fb8b2f9dfb3719e2bb730555dbe088ee7040bfbc3be233","./assets/css/pwa.css":"8d9305417dcdbf34b79da8a779f3e5eedaad8a0367b6632d4ddc3fda4567c5c8","./assets/js/app.mjs":"11d60187dee6e6f5f4cc404e1caae8b81f604bd543af9e20c935379e08bf0b58","./assets/js/export-filename.mjs":"1cdf2fd80d796af2c55bf15098bd3b482617f98eb4bcb138f2396d6321b1114a","./assets/js/update-check.mjs":"3ebffdd5965ddfaca3f5fd9b038df25ae0fa0808645079c24ef5339d966144cb","./assets/js/version-registry.mjs":"d0815292c8a36ff64b6a1e54a83b459a52374545f29ed37f2f7ebf38b587a2be","./assets/js/i18n.mjs":"bcd871c7f13cc4e91837769e65362984c4c920a0d2aa5b56a93c43259a6fff88","./assets/js/payload.mjs":"64c9df6cc97ea57cf9591c4cb54905bd7fd516d37da0e95eecf19a85eadb812b","./assets/js/renderer.mjs":"ae1417bdf671f210b6d973757126b0287f231699b5e873dbc4d58fbb423f182b","./assets/js/vendor/qr-engine.mjs":"3643cb0d690ac20ad0ca52b1c1ebfe17dc6b4293df486ea2ac39c8c7cfa02d18","./assets/js/pwa.mjs":"234cb41a9721314fa512850405d47d3be97950e8263b78a0c62979a53ac46b62","./assets/images/mark.svg":"b4d2b14625d130f688c60f1dbc22f31888a688cec5299cdcb36dece6189190b7","./assets/images/flags/gb.svg":"b629b947da01efe97734443699ca09268e6aee3987de2c48c3511de78562ff2f","./assets/images/flags/hr.svg":"45aeaeca9e01479198c3247b4b40ef488d02fe60194591e9b98e7272e2c43974","./assets/images/flags/de.svg":"066f356f86707f5b34cd5011513c5c0e34e7a22af1b0b4b631c477fc710faf86","./assets/images/flags/it.svg":"c43d0781e9800888607fb1c439730f01ad80431ce3e3ac7498e47975a1e801db","./assets/images/flags/es.svg":"8be72cadd1ea97fe29abe75622a10ce9f0ada027070e0f2cb57fa390dcba95c0","./assets/images/flags/fr.svg":"8ff9bbc482a7bfaef042d9a8ac1f829340d0e550ccf2bafef6e94d192647fc64"};
async function verifyCore(cache) {
  for (const [path, expected] of Object.entries(CORE_DIGESTS)) {
    const response = await cache.match(new URL(path, ROOT).href);
    if (!response) throw new Error('Missing core asset: '+path);
    const bytes = await response.arrayBuffer();
    const digest = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)), n=>n.toString(16).padStart(2,'0')).join('');
    if (digest !== expected) throw new Error('Core asset version mismatch: '+path);
  }
}
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const toRequest = url => new Request(url, {credentials:'same-origin',cache:'reload',redirect:'error'});
    try {
      await cache.addAll(ABSOLUTE.filter(url => REQUIRED.has(url)).map(toRequest));
      await verifyCore(cache);
    } catch (error) {
      // A failed new install must never advertise an unverified offline shell.
      await caches.delete(CACHE_NAME);
      throw error;
    }
    try { await cache.addAll(ABSOLUTE.filter(url => !REQUIRED.has(url)).map(toRequest)); }
    catch { /* A nonessential static asset failed; core app remains available. */ }
  })());
});
self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== ROOT.origin) return;
  // Only the exact app entry can use the offline navigation fallback. Query string
  // (?install=web or otherwise) is NOT used as a cache key or stored.
  if (request.mode === 'navigate' && ENTRY_PATHS.has(url.pathname)) {
    event.respondWith((async () => {
      const cached = await (await caches.open(CACHE_NAME)).match(ROOT.href);
      if (cached) return cached;
      return Response.error();
    })());
    return;
  }
  // Fixed allow-list; never runtime-cache arbitrary URLs or API responses.
  if (url.search || !STATIC.has(url.href)) return;
  event.respondWith((async () => {
    // The active worker serves its own installed shell, never mixes releases.
    const cached = await (await caches.open(CACHE_NAME)).match(url.href);
    if (cached) return cached;
    // Only optional assets may be absent after install; no runtime writes.
    if (REQUIRED.has(url.href)) return Response.error();
    try { const fresh = await fetch(request, {cache:'no-store'}); if (fresh.ok) return fresh; } catch {}
    return Response.error();
  })());
});
