// 警報頁後面的導航地圖：斜視角、車頭朝前、車在畫面下半。只管畫，載不到也不影響警報
// 地圖資料 OpenFreeMap © OpenMapTiles © OpenStreetMap contributors；元件 MapLibre GL 6.23.1（BSD-3）
import * as M from './地圖/maplibre-gl.js';
import { 載圖 } from './點圖.js';
import { 推位 } from './核心.js';
M.setWorkerUrl(new URL('./地圖/maplibre-gl-worker.js', import.meta.url).href);
// 鏡頭和顏色照 R8 Companion 的截圖量的（2027-01-02 用戶要一樣；用 9 個路口反推）：斜 53 度、視野 30 度（855px 高的畫面）、停著時 16.77 級
const 斜 = 53, 視距 = 1600, 級 = [16.77, 16.17, 15.47];
// 兩套顏色，跟手機的淺色／深色模式走
const 深配 = { 填: { background: '#3f4f66', water: '#1f4a63', landuse_residential: '#3f4f66', landcover_wood: '#2b5a53', landuse_park: '#285d57' }, 小路: '#2f3744', 大路: '#2b323e', 邊: '#262d38', 機場: '#4a5b74', 河: '#1f4a63', 鐵: null, 字: '#fff', 暈: '#1d2638', 房: '#556b8f', 公園: '#285d57', 草: '#315853', 店字: ['#ffae78', '#f3df85', '#9be29a', '#d3d8e0'] };
const 淺配 = { 填: { background: '#e4e8ee', water: '#a6cfe8', landuse_residential: '#e4e8ee', landcover_wood: '#bddcb9', landuse_park: '#b9deb6' }, 小路: '#ffffff', 大路: '#ffffff', 邊: '#aeb8c8', 機場: '#cfd7e3', 河: '#a6cfe8', 鐵: '#b4bcc9', 字: '#1f2937', 暈: '#ffffff', 房: '#c3cede', 公園: '#b9deb6', 草: '#cde5c8', 店字: ['#a34700', '#6e5a00', '#1d6b2a', '#4b5563'] };
const 食 = ['restaurant', 'fast_food', 'cafe', 'bar', 'beer', 'bakery', 'ice_cream'], 店 = ['shop', 'grocery', 'clothing_store', 'hairdresser', 'fuel', 'car', 'alcohol_shop', 'laundry'], 園 = ['park', 'garden', 'playground'], 灰 = ['school', 'college', 'hospital', 'place_of_worship', 'town_hall', 'police', 'post', 'library', 'bank', 'lodging', 'stadium', 'railway'];
async function 樣式(淺) {
  const 配 = 淺 ? 淺配 : 深配, 填 = 配.填;
  const r = await fetch('https://tiles.openfreemap.org/styles/dark'); if (!r.ok) throw new Error('地圖樣式 ' + r.status); const s = await r.json();
  s.layers = s.layers.filter(l => l.id !== 'building' && !/boundary/.test(l.id));
  for (const l of s.layers) {
    l.paint ??= {};
    if (填[l.id]) l.paint[l.type === 'background' ? 'background-color' : 'fill-color'] = 填[l.id];
    if (/highway_(minor|path)/.test(l.id)) l.paint['line-color'] = 配.小路;
    if (/highway_(major|motorway)_(inner|subtle)/.test(l.id)) l.paint['line-color'] = 配.大路;
    if (l['source-layer'] === 'aeroway') l.paint[l.type === 'fill' ? 'fill-color' : 'line-color'] = 配.機場; // 機場跑道原本全黑，看起來像車子的影子
    if (l.id === 'highway_path') delete l.paint['line-dasharray'];
    if (l.id === 'waterway') l.paint['line-color'] = 配.河;
    if (/casing/.test(l.id)) l.paint['line-color'] = 配.邊;
    if (配.鐵 && /^(railway|road_)/.test(l.id) && l.type !== 'symbol') l.paint[l.type === 'fill' ? 'fill-color' : 'line-color'] = /dashline/.test(l.id) ? '#fff' : 配.鐵;
    if (l.type === 'symbol' && l.layout?.['text-field']) {
      l.layout['text-field'] = ['coalesce', ['get', 'name:zh-Hant'], ['get', 'name']]; if (/highway_name/.test(l.id)) l.layout['text-size'] = 12.5;
      Object.assign(l.paint, { 'text-color': 配.字, 'text-halo-color': 配.暈, 'text-halo-width': 1.5 });
    }
  }
  const 字 = s.layers.findIndex(l => l.type === 'symbol' && /highway_name/.test(l.id)), 字型 = s.layers[字]?.layout?.['text-font'] ?? ['Noto Sans Regular'];
  s.layers.splice(字 < 0 ? s.layers.length : 字, 0, { id: '房', type: 'fill-extrusion', source: '房', minzoom: 14.5, paint: { 'fill-extrusion-color': 配.房, 'fill-extrusion-height': ['get', '高'], 'fill-extrusion-base': ['get', '底'], 'fill-extrusion-opacity': 1 } });
  s.layers.splice(1, 0, { id: '草', type: 'fill', source: 'openmaptiles', 'source-layer': 'landcover', filter: ['match', ['get', 'class'], ['grass', 'farmland'], true, false], paint: { 'fill-color': ['match', ['get', 'subclass'], ['park', 'garden'], 配.公園, 配.草] } });
  s.layers.push({ id: '店家', type: 'symbol', source: 'openmaptiles', 'source-layer': 'poi', minzoom: 15.6, filter: ['all', ['has', 'name'], ['match', ['get', 'class'], [...食, ...店, ...園, ...灰], true, false]], layout: { 'icon-image': ['match', ['get', 'class'], 食, '食', 店, '店', 園, '園', '灰'], 'icon-size': .78, 'text-field': ['coalesce', ['get', 'name:zh-Hant'], ['get', 'name']], 'text-font': 字型, 'text-size': 11.5, 'text-variable-anchor': ['left', 'right'], 'text-radial-offset': 1.05, 'text-max-width': 20, 'symbol-sort-key': ['get', 'rank'] }, paint: { 'text-color': ['match', ['get', 'class'], 食, 配.店字[0], 店, 配.店字[1], 園, 配.店字[2], 配.店字[3]], 'text-halo-color': 配.暈, 'text-halo-width': 1.5 } });
  s.light = { anchor: 'viewport', color: '#fff', intensity: .38 }; // 屋頂亮、側面暗，才有立體感
  s.sources.房 = { type: 'geojson', data: { type: 'FeatureCollection', features: [] }, maxzoom: 15, buffer: 8, tolerance: .2 };
  s.layers.splice(1, 0, { id: '房料', type: 'fill', source: 'openmaptiles', 'source-layer': 'building', minzoom: 14, paint: { 'fill-opacity': 0 } }); // 看不見，只是讓地圖把房子資料載進來
  s.sources.點 = { type: 'geojson', data: { type: 'FeatureCollection', features: [] } };
  s.layers.push({ id: '點', type: 'circle', source: '點', minzoom: 11, filter: ['!', ['has', '圖']], paint: { 'circle-color': ['get', '色'], 'circle-radius': ['interpolate', ['linear'], ['zoom'], 12, 5, 16, 15], 'circle-stroke-color': '#fff', 'circle-stroke-width': 2 } },
    { id: '點字', type: 'symbol', source: '點', minzoom: 14.5, layout: { 'text-field': ['get', '字'], 'text-font': 字型, 'text-size': 14, 'text-allow-overlap': true, 'text-ignore-placement': true }, paint: { 'text-color': '#1a1000' } },
    { id: '點圖', type: 'symbol', source: '點', minzoom: 11, filter: ['has', '圖'], layout: { 'icon-image': ['get', '圖'], 'icon-size': ['interpolate', ['linear'], ['zoom'], 12, .5, 16, 1.5], 'icon-offset': ['case', ['has', '旁'], ['literal', [24, 0]], ['literal', [0, 0]]], // 慢車道那支畫在快車道那支旁邊，不然疊在一起看起來只有一支
       'icon-allow-overlap': true, 'icon-ignore-placement': true } });
  return s;
}
const 刷色 = (m, s) => { for (const l of s.layers) if (m.getLayer(l.id)) for (const k in l.paint) if (/color/.test(k)) m.setPaintProperty(l.id, k, l.paint[k]); };
// 地點頁的底圖：同一套向量地圖，平的、朝北，墊在 Leaflet 底下跟著它動（2027-01-02 用戶嫌原本的圖片地圖糊）。點、標籤、手勢都還是 Leaflet 管。載不到就叫 壞()，改用圖片地圖
export async function 底圖(圖, 框, 淺色, 壞) {
  let 走了 = false, 好 = false, m = null, 鐘; const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none';
  const 收 = () => { 走了 = true; clearTimeout(鐘); 圖.off('move', 跟); 圖.off('zoomanim', 縮); 圖.off('unload', 收); 淺色.removeEventListener('change', 換); m?.remove(); m = null; d.remove(); };
  const 敗 = e => { if (走了 || 好) return; console.log('地點底圖', e?.message ?? e); 收(); 壞(); };
  const 位 = () => { const c = 圖.containerPointToLatLng(圖.getSize().divideBy(2)); return { center: [c.lng, c.lat], zoom: 圖.getZoom() - 1 }; }; // 不用 getCenter：剛好拖回原位時它會給舊的中心。 圖片地圖一格 256、向量 512，差一級
  const 跟 = () => { if (!m) return; m.jumpTo(位()); if (好) m.redraw(); }; // 馬上重畫，點和路才不會前後差一格
  const 縮 = e => m?.easeTo({ center: [e.center.lng, e.center.lat], zoom: e.zoom - 1, duration: 250, easing: t => 1 - (1 - t) ** 3, essential: true });
  const 平 = async 淺 => { const s = await 樣式(淺), 配 = 淺 ? 淺配 : 深配; s.layers = s.layers.filter(l => !['房', '點', '點字', '點圖'].includes(l.id)); delete s.sources.房; delete s.sources.點; delete s.light; Object.assign(s.layers.find(l => l.id === '房料').paint, { 'fill-opacity': .55, 'fill-color': 配.房 }); return s; };
  const 換 = async () => { try { const s = await 平(淺色.matches); if (m) 刷色(m, s); } catch (e) { console.log('地點換色', e); } };
  圖.on('unload', 收); 鐘 = setTimeout(() => 敗('太久'), 12000);
  try {
    const s = await 平(淺色.matches); if (走了) return; 框.prepend(d);
    m = new M.Map({ container: d, style: s, ...位(), interactive: false, attributionControl: false, fadeDuration: 0, pixelRatio: Math.min(3, devicePixelRatio) });
    圖.底 = m; // 測試用
    m.on('error', e => 敗(e.error)); m.on('load', async () => { 好 = true; clearTimeout(鐘); const 圖們 = await 載圖(); if (m) for (const k in 圖們) if (!m.hasImage(k)) m.addImage(k, 圖們[k].getContext('2d').getImageData(0, 0, 96, 96), { pixelRatio: 4 }); });
    圖.on('move', 跟); 圖.on('zoomanim', 縮); 淺色.addEventListener('change', 換);
  } catch (e) { 敗(e); }
}
export class 景 {
  constructor(el, { 拖, 壞 }) { this.el = el; this.拖 = 拖; this.壞 = 壞; this.跟 = true; this.向 = 0; this.好 = false; }
  async 換色(淺) { // 手機切換淺色／深色：只換顏色，地圖不用重載
    if (this.淺 === 淺) return; this.淺 = 淺;
    try { const s = await 樣式(淺); if (this.淺 !== 淺 || !this.圖) return; 刷色(this.圖, s); } catch (e) { console.log('地圖換色', e); this.淺 = !淺; }
  }
  async 開(中, 淺 = false) {
    this.淺 = 淺;
    this.圖 = new M.Map({ container: this.el, style: await 樣式(淺), center: [中.lng, 中.lat], zoom: 級[0], pitch: 斜, maxPitch: 65, attributionControl: false, fadeDuration: 0, pixelRatio: Math.min(2, devicePixelRatio) });
    this.圖.on('error', e => { console.log('地圖', e.error?.message); if (!this.好) this.壞(); });
    this.圖.on('load', async () => { this.有圖 = await 載圖(); for (const k in this.有圖) this.加圖(k, this.有圖[k]); this.好 = true; if (this.點料) this.放點(this.點料); this.壞(false); });
    this.圖.on('sourcedata', e => { if (e.sourceId === 'openmaptiles' && e.tile) this.等蓋(); }); this.圖.on('moveend', () => { const c = this.圖.getCenter(); if (!this.蓋在 || c.distanceTo(this.蓋在) > 300) this.等蓋(); });
    // 手指碰地圖（點、拖、兩指縮放或轉）：轉成正上方直看、房子變平，可以自由看；按「回到我」才回斜看跟車（2027-01-02 用戶要跟 R8 Companion 一樣）
    this.圖.touchPitch?.disable();
    for (const k of ['dragstart', 'zoomstart', 'rotatestart']) this.圖.on(k, e => { if (e.originalEvent) this.直看(); });
    for (const k of ['dragend', 'zoomend', 'rotateend']) this.圖.on(k, e => { if (e.originalEvent) this.拖時 = Date.now(); });
    this.圖.on('click', () => { if (!document.querySelector('#選面:not([hidden])')) this.直看(true); }); // 選單開著時點地圖只是要關選單
    const d = document.createElement('div'); d.className = '我車'; const 圖 = this.車圖 = document.createElement('i'), 試 = new Image(); d.append(圖); // 72 個方向的 3D 車，由 車標模型/產生車標.cjs 算出來
    試.onerror = () => { d.innerHTML = '<svg viewBox="0 0 54 54"><path d="M27 8 42 43 27 35 12 43z" fill="#3d9bff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>'; }; 試.src = '車標.webp'; // 車圖載不到就用箭頭
    this.圖.on('rotate', () => this.轉車()); this.圖.on('zoom', () => this.縮車()); this.縮車();
    this.車 = new M.Marker({ element: d, rotationAlignment: 'viewport', pitchAlignment: 'viewport', subpixelPositioning: true }); // 不准湊整數像素，不然慢慢滑會抖
    this.留白();
  }
  留白(條) { // 車固定在下半部：警報卡在上面、車速在左下。橫放時卡片佔左邊，車就靠右
    const a = this.el.getBoundingClientRect(), h = a.height, 橫 = a.width > h, y = h * (橫 ? .62 : .66), 左 = 橫 && 條 ? Math.round(條.right) : 0;
    const v = { top: 0, bottom: 0, left: 左, right: 左 ? 110 : 0 }, k = JSON.stringify([v, h]);
    if (k === this.白 || !this.圖) return; this.白 = k; this.低 = y - h / 2; this.圖.setVerticalFieldOfView(2 * Math.atan(h / 2 / 視距) * 180 / Math.PI); if (this.跟 && this.位) { this.目 = this.顯; this.圖.jumpTo({ ...this.看(), padding: v }); this.擺車(this.顯, this.向); } else this.圖.setPadding(v);
  }
  等蓋() { this.蓋鐘 ??= setTimeout(() => { this.蓋鐘 = null; this.蓋房(); }, 500); }
  蓋房() { // 開放地圖把整片房子併成一塊，又大多沒有樓高：拆成一棟一棟，沒樓高的用 9～16 公尺錯開（假的，只是好看）。同一棟每次都一樣高
    if (!this.圖?.getSource('房') || this.圖.getZoom() < 14.3) return; const c = this.蓋在 = this.圖.getCenter(), 經 = .016, 緯 = .0145, 看過 = new Set(), 出 = [];
    for (const f of this.圖.querySourceFeatures('openmaptiles', { sourceLayer: 'building' })) {
      const 真 = f.properties.render_height, g = f.geometry;
      for (const 塊 of g.type === 'Polygon' ? [g.coordinates] : g.coordinates) {
        const [x, y] = 塊[0][0]; if (Math.abs(x - c.lng) > 經 || Math.abs(y - c.lat) > 緯) continue;
        const k = x.toFixed(6) + y.toFixed(6) + 塊[0].length; if (看過.has(k)) continue; 看過.add(k);
        const 亂 = Math.abs(Math.round(x * 1e5) * 7919 + Math.round(y * 1e5) * 104729) % 97 / 96;
        出.push({ type: 'Feature', geometry: { type: 'Polygon', coordinates: 塊 }, properties: { 高: 真 > 6 ? 真 : Math.round((9 + 亂 * 7) * 10) / 10, 底: f.properties.render_min_height || 0 } });
      }
    }
    const 碼 = 出.length + '|' + c.lng.toFixed(3) + c.lat.toFixed(3); if (碼 === this.蓋碼) return; this.蓋碼 = 碼; this.圖.getSource('房').setData({ type: 'FeatureCollection', features: 出 });
  }
  看向(g, 框) { // 正在提醒的點：圈起來，太遠就把地圖拉遠到看得見，越近自己放大回來
    this.標 = g ? [g.lng, g.lat] : null; this.頂 = 框 ? Math.max(0, 框.bottom - this.el.getBoundingClientRect().top) : 0; if (!this.圖) return;
    if (!g) { if (this.圈上) { this.圈.remove(); this.圈上 = false; } return; }
    if (!this.圈) { const d = document.createElement('div'); d.className = '圈'; this.圈 = new M.Marker({ element: d, rotationAlignment: 'viewport', pitchAlignment: 'viewport' }); }
    this.圈.setLngLat(this.標); if (!this.圈上) { this.圈.addTo(this.圖); this.圈上 = true; }
  }
  遠近(基) { // 點投影到畫面上要在提示條下面、左右不出界；最多拉遠到 14 級
    if (!this.標 || !this.位) return 基;
    const a = this.el.getBoundingClientRect(), p = 斜 * Math.PI / 180, b = this.向 * Math.PI / 180, 米 = 111195, 車 = this.目 ?? this.位, dy = (this.標[1] - 車[1]) * 米, dx = (this.標[0] - 車[0]) * 米 * Math.cos(this.位[1] * Math.PI / 180);
    const 前 = dx * Math.sin(b) + dy * Math.cos(b), 側 = Math.abs(dx * Math.cos(b) - dy * Math.sin(b)), 遠 = this.低 * 視距 / (視距 * Math.cos(p) + this.低 * Math.sin(p)); if (前 < 0) return 基;
    for (let z = 基; z > 14; z -= .05) {
      const 倍 = 512 * 2 ** z / (40075017 * Math.cos(this.位[1] * Math.PI / 180)), s = 前 * 倍 - 遠, 深 = 視距 + s * Math.sin(p);
      if (深 > 0 && 視距 * s * Math.cos(p) / 深 < a.height / 2 - this.頂 - 34 && 視距 * 側 * 倍 / 深 < a.width / 2 - 28) return z;
    }
    return 14;
  }
  看() { // 車要在畫面中間往下「低」像素的地方：地圖中心就放在車前方，鏡頭才跟 R8 Companion 一樣
    const zoom = this.遠近(級[this.檔 ?? 0]), b = this.向 * Math.PI / 180, p = 斜 * Math.PI / 180, c = M.MercatorCoordinate.fromLngLat(this.目 ?? this.位), 遠 = this.低 * 視距 / (視距 * Math.cos(p) + this.低 * Math.sin(p)) / (512 * 2 ** zoom);
    return { center: new M.MercatorCoordinate(c.x + Math.sin(b) * 遠, c.y - Math.cos(b) * 遠).toLngLat(), bearing: this.向, pitch: 斜, zoom };
  }
  加圖(k, c) { this.圖.addImage(k, c.getContext('2d').getImageData(0, 0, 96, 96), { pixelRatio: 4 }); }
  放點(L) { this.點料 = L; if (!this.好) return; this.圖.getSource('點').setData({ type: 'FeatureCollection', features: L.map(p => ({ type: 'Feature', geometry: { type: 'Point', coordinates: [p.lng, p.lat] }, properties: { 色: p.色, 字: p.字 ?? '', ...(p.旁 ? { 旁: 1 } : {}), ...(this.有圖[p.圖] ? { 圖: p.圖 } : {}) } })) }); }
  走(p, 向, 速, 推 = 0) { // 每次定位叫一次；停著不動就不重畫，省電。推＝手機定位給的車速（公里），用來推算車子現在到哪；沒有就不推算
    if (!this.圖) return; const 到 = [p.lng, p.lat], 舊 = this.位, 刻 = performance.now(), 前向 = this.向; if (向 != null) this.向 = 向; this.位 = 到;
    if (!舊) { this.擺車(到, this.向); this.車.addTo(this.圖); }
    if (!舊 || 舊[0] !== 到[0] || 舊[1] !== 到[1] || p.時 !== this.定時) {
      const 隔 = 刻 - this.上刻, 連 = 隔 > 200 && 隔 < 2500, v = 推 > 5 && 向 != null ? 推 / 3.6 : 0, 轉 = ((this.向 - 前向 + 540) % 360 + 360) % 360 - 180;
      if (連) this.隔 = ((this.隔 ?? 隔) + 隔) / 2; this.減 = 連 && v ? Math.max(-6, Math.min(0, (v - this.推速) * 1000 / 隔)) : 0;
      this.轉 = 連 && v && Math.abs(轉) * 1000 / 隔 > 5 ? Math.max(-40, Math.min(40, 轉 * 1000 / 隔)) * .6 : 0; // 直走時方向會小抖，5 度以下不算轉彎；打六折，出彎才不會甩過頭
      this.推速 = v; this.上刻 = 刻; this.定時 = p.時;
    }
    if (!this.跟 && 速 > 10 && Date.now() - this.拖時 > 15000) { this.回(); return; } // 開車時手指碰到，過一會自己跟回來
    let n = this.檔 ?? 0; while (n < 2 && 速 > [45, 80][n] + 4) n++; while (n && 速 < [45, 80][n - 1] - 4) n--; // 多差 4 公里才換，不然在 80 上下地圖會一直忽大忽小
    if (this.跟) this.檔 = n;
    if (舊) this.滑(Math.min(2000, Math.max(300, (this.隔 ?? 1000) * 1.15))); else this.圖.jumpTo(this.看());
  }
  目標(長) { // 滑完那一刻車子應該在哪。最多推算 3.5 秒，定位再不來就停下來等
    const 秒 = Math.min(3.5, (performance.now() - this.上刻 + 長) / 1000), 到 = this.推速 ? 推位(this.位, this.向, this.推速, this.減, this.轉, 秒) : this.位;
    const b = this.向 * Math.PI / 180, 比 = Math.cos(到[1] * Math.PI / 180), x = (到[0] - this.顯[0]) * 111195 * 比, y = (到[1] - this.顯[1]) * 111195, 前 = x * Math.sin(b) + y * Math.cos(b);
    return 前 < 0 && 前 > -12 ? [到[0] - Math.sin(b) * 前 / 111195 / 比, 到[1] - Math.cos(b) * 前 / 111195] : 到; // 煞車時多推了幾公尺：原地等，不要倒退
  }
  擺車(位, 向) { this.顯 = 位; this.顯向 = 向; this.車.setLngLat(位); this.轉車(); }
  滑(長, 硬) { // 車和地圖同一個節拍一起滑到新位置：以前車先跳過去、地圖才慢慢跟，看起來一格一格。時間比定位間隔長一點，下一次定位來之前不會停住
    const 從 = this.顯, 從向 = this.顯向, 前目 = this.目 ?? 從, 到 = this.目 = this.目標(長), 近 = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) < 2e-5, 轉 = ((this.向 - 從向 + 540) % 360 + 360) % 360 - 180;
    clearTimeout(this.推鐘); if (this.推速 && performance.now() - this.上刻 < 3500) this.推鐘 = setTimeout(() => { if (this.圖) this.滑(長); }, 長 - 40); // 定位晚來：接著往前滑，不要停住
    if (!硬 && 近(從, 到) && (近(前目, 到) || performance.now() > this.滑止) && Math.abs((this.向 - (this.跟 ? this.圖.getBearing() : 從向) + 540) % 360 - 180) < 3) return;
    const 步 = t => { this.擺車([從[0] + (到[0] - 從[0]) * t, 從[1] + (到[1] - 從[1]) * t], 從向 + 轉 * t); return t; };
    cancelAnimationFrame(this.幀); this.滑止 = performance.now() + 長;
    if (this.跟) { this.圖.easeTo({ ...this.看(), duration: 長, easing: 步, essential: true }); return; } // essential：手機開了「減少動態效果」也要滑，不然又變一格一格
    const 起 = performance.now(), 畫 = () => { if (!this.圖 || this.跟) return; const t = Math.min(1, (performance.now() - 起) / 長); 步(t); if (t < 1) this.幀 = requestAnimationFrame(畫); }; 畫(); // 手指拖開看別處時，只有車在滑
  }
  轉車() { const n = ((Math.round(((this.顯向 ?? this.向) - this.圖.getBearing()) / 5) % 72) + 72) % 72; if (n !== this.格) { this.格 = n; this.車圖.style.backgroundPosition = `${n % 12 / 11 * 100}% ${Math.floor(n / 12) / 5 * 100}%`; } } // 車頭方向減掉地圖轉的角度，挑對應那一格
  縮車() { const k = Math.max(.5, Math.min(1, 2 ** (this.圖.getZoom() - 15.3))).toFixed(3); if (k !== this.倍) { this.倍 = k; this.車圖.style.transform = `scale(${k})`; } } // 開車視角（15.3 以上）原大小，地圖拉遠車跟著變小，最小一半才看得到
  直看(點) { // 點＝只點一下：順便把車移到畫面中間
    this.拖時 = Date.now(); if (!this.位) return; const 第一 = this.跟; this.跟 = false; if (第一) { this.平房(true); this.拖(); }
    if (點) { if (第一) this.圖.easeTo({ center: this.顯, pitch: 0, duration: 450, essential: true }); return; }
    cancelAnimationFrame(this.立幀); const 起 = performance.now(), 原 = this.圖.getPitch(); // 手指還在拖：只改角度、一格一格來，才不會跟手勢搶地圖的位置
    const 轉 = () => { if (!this.圖 || this.跟) return; const t = Math.min(1, (performance.now() - 起) / 300); const m = this.圖, a = m.project(this.顯); m.jumpTo({ pitch: 原 * (1 - t) }); const b = m.project(this.顯), c = m.project(m.getCenter()); m.jumpTo({ center: m.unproject([c.x + b.x - a.x, c.y + b.y - a.y]) }); // 車留在原來的地方，不要跟著角度往下掉
      if (t < 1) this.立幀 = requestAnimationFrame(轉); }; if (原 > 0) 轉();
  }
  平房(平) { if (this.圖?.getLayer('房')) this.圖.setPaintProperty('房', 'fill-extrusion-height', 平 ? ['+', ['get', '底'], .1] : ['get', '高']); }
  回() { if (!this.跟) this.平房(false); this.跟 = true; this.拖(); if (this.位 && this.圖) this.滑(500, true); } // 車沒動也要把地圖拉回來
  關() { clearTimeout(this.推鐘); this.圖?.remove(); this.圖 = null; }
}
