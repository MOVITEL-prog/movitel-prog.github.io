// Takes the place of the old one in the phones where the old address is installed: empties what it kept and leaves.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('l4-expansao-shell')).map((k) => caches.delete(k)))).then(() => self.registration.unregister())))
