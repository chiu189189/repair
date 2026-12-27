// CHIU189 秘書：審稿／排程通知（2026-11-05；12/1 加通知紀錄）
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
// 2026-12-10 用戶：主畫面 App 按完通過跑回 12/9 舊版 → 打開網頁（navigate）一律跟網站拿最新的、不用手機裡存的舊網頁；沒網路才退回一般讀法
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate' || e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(function () { return fetch(e.request); }));
});
self.addEventListener('push', function (e) {
  var d = {}; try { d = e.data.json(); } catch (x) { d = { title: 'CHIU189 秘書', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title || 'CHIU189 秘書', {
      body: d.body || '', icon: 'icon.png', badge: 'icon.png', tag: d.tag || ('chiu189-' + Date.now()), data: { url: d.url || './' } }),
    saveNote({ t: Date.now(), title: d.title || 'CHIU189 秘書', body: d.body || '', url: d.url || '' }).then(function () {
      return self.clients.matchAll({ type: 'window' }).then(function (l) { l.forEach(function (w) { w.postMessage({ note: 1 }); }); });
    }).catch(function () {})
  ]));
});
// 2026-12-01：用戶「點進去就看不見通知、不記得剛剛說什麼」→ 每則推播存一份在手機（IndexedDB chiu189/notes，留最近 50 則），秘書頁按 🔔 看
function saveNote(n) {
  return new Promise(function (ok, bad) {
    var q = indexedDB.open('chiu189', 1);
    q.onupgradeneeded = function () { q.result.createObjectStore('notes', { keyPath: 't' }); };
    q.onerror = function () { bad(q.error); };
    q.onsuccess = function () {
      var db = q.result, tx = db.transaction('notes', 'readwrite'), st = tx.objectStore('notes');
      st.put(n);
      var k = st.getAllKeys();
      k.onsuccess = function () { var ks = k.result; for (var i = 0; i < ks.length - 50; i++) st.delete(ks[i]); };
      tx.oncomplete = function () { db.close(); ok(); };
      tx.onerror = function () { db.close(); bad(tx.error); };
    };
  });
}
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || './';
  // 2026-11-21：iPhone 主畫面版點通知常常只把審稿頁叫到前面、不換頁 → 先記下要開的網址，審稿頁一回到前面就自己跳過去
  var same = url.indexOf(self.location.origin) === 0;
  e.waitUntil((same ? caches.open('pending').then(function (c) {
    return c.put('pending-open', new Response(JSON.stringify({ url: url, t: Date.now() })));
  }).catch(function () {}) : Promise.resolve()).then(function () {
    return self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  }).then(function (list) {
    if (!list.length) return self.clients.openWindow(url);
    var w = list[0];
    if (same) { try { w.postMessage({ open: url }); } catch (x) {} }
    return w.focus().catch(function () {}).then(function () {
      if (same && 'navigate' in w) return w.navigate(url).catch(function () {});
    });
  }));
});
