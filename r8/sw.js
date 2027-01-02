// 先抓網路最新版，沒訊號（地下室）才用上次存的
const C = 'r8-1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', '樣式.css', '程式.js', '核心.js', '連線.js', '設定表.js', '測速點.js', '執法點.js', '車友點.js', '點圖.js', '頻率表.js', '區間表.js', '不靜區.js', '噪音點.js', '來路.js', '測速路.js', '語音隊.js', '雲備份.js', '通行.js', '景.js', '車標.webp', 'R8機.webp', '地圖/maplibre-gl.css', 'leaflet/leaflet.css', 'leaflet/leaflet-src.esm.js']))); });
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith(fetch(e.request, e.request.cache === 'default' ? { cache: 'no-cache' } : {}).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, k))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
