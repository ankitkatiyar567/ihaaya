// Ihaaya moved to https://ihaaya.kidsmemocuddle.com/. A phone that still has the old app's offline copy fetches this
// file on its next visit: it drops this address's copy and steps aside, so the page shows the "moved" note.
const SCOPE = new URL(self.registration.scope).pathname;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.endsWith(':' + SCOPE) || (SCOPE === '/ihaaya/' && /^ihaaya-v\d+$/.test(k))).map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll({ type: 'window' }))
    .then(cs => cs.forEach(c => c.navigate(c.url))));
});
