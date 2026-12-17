/* receives notifications while the app is closed */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (err) {}
  e.waitUntil(self.registration.showNotification(d.title || 'TyloveYu 💞', {body: d.body || 'Something new for you', icon: 'icon-192.png', badge: 'icon-192.png'}));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(open => open.length ? open[0].focus() : self.clients.openWindow('./')));
});
