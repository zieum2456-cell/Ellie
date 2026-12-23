// 점심약·아침기도 — 알림 표시용 최소 서비스 워커
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const page = (e.notification.data && e.notification.data.url) || 'medcheck.html';
  const key = page.replace('.html', '');
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if (c.url.includes(key)) return c.focus(); }
    return self.clients.openWindow(page);
  })());
});
