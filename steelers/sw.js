const CACHE = 'steelers-v1';
const FILES = ['/', '/index.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
self.addEventListener('push', e => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification(d.title || '🏈 Steelers', {
    body: d.body || 'Novedad de los Pittsburgh Steelers',
    icon: '/icon.png', badge: '/icon.png',
    vibrate: [200,100,200], requireInteraction: true, tag: 'steelers', renotify: true
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window'}).then(cs => {
    for(const c of cs) if('focus' in c) return c.focus();
    if(clients.openWindow) return clients.openWindow('/');
  }));
});
