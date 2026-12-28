// Igra radi i bez interneta: prvo probaj novu verziju sa mreže, a ako mreže nema, koristi sačuvanu.
const KES = 'hajduk-1.0.0', FAJLOVI = ['./', 'manifest.webmanifest', 'ikona-180.png', 'ikona-192.png', 'ikona-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(KES).then(k => k.addAll(FAJLOVI)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(s => Promise.all(s.filter(n => n.startsWith('hajduk-') && n !== KES).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const kopija = r.clone(); caches.open(KES).then(k => k.put(e.request, kopija)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
