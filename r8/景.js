// 警報頁後面的導航地圖：斜視角、車頭朝前、車在畫面下半。只管畫，載不到也不影響警報
// 地圖資料 OpenFreeMap © OpenMapTiles © OpenStreetMap contributors；元件 MapLibre GL 6.23.1（BSD-3）
import * as M from './地圖/maplibre-gl.js';
import { 載圖, 限速圖 } from './點圖.js';
M.setWorkerUrl(new URL('./地圖/maplibre-gl-worker.js', import.meta.url).href);
const 填 = { background: '#26404a', water: '#173a5c', landuse_residential: '#2b4450', landcover_wood: '#24584a', landuse_park: '#28604f' };
async function 樣式() {
  const r = await fetch('https://tiles.openfreemap.org/styles/dark'); if (!r.ok) throw new Error('地圖樣式 ' + r.status); const s = await r.json();
  s.layers = s.layers.filter(l => l.id !== 'building' && !/boundary/.test(l.id));
  for (const l of s.layers) {
    l.paint ??= {};
    if (填[l.id]) l.paint[l.type === 'background' ? 'background-color' : 'fill-color'] = 填[l.id];
    if (/highway_(minor|path)/.test(l.id)) l.paint['line-color'] = '#52667c';
    if (/highway_(major|motorway)_(inner|subtle)/.test(l.id)) l.paint['line-color'] = '#8296b0';
    if (l['source-layer'] === 'aeroway') l.paint[l.type === 'fill' ? 'fill-color' : 'line-color'] = '#3d5563'; // 機場跑道原本全黑，看起來像車子的影子
    if (/casing/.test(l.id)) l.paint['line-color'] = '#1a2833';
    if (l.type === 'symbol' && l.layout?.['text-field']) {
      l.layout['text-field'] = ['coalesce', ['get', 'name:zh-Hant'], ['get', 'name']]; if (/highway_name/.test(l.id)) l.layout['text-size'] = 15;
      Object.assign(l.paint, { 'text-color': '#fff', 'text-halo-color': '#14222c', 'text-halo-width': 1.6 });
    }
  }
  const 字 = s.layers.findIndex(l => l.type === 'symbol' && /highway_name/.test(l.id)), 字型 = s.layers[字]?.layout?.['text-font'] ?? ['Noto Sans Regular'];
  s.layers.splice(字 < 0 ? s.layers.length : 字, 0, { id: '房', type: 'fill-extrusion', source: 'openmaptiles', 'source-layer': 'building', minzoom: 14.5, paint: { 'fill-extrusion-color': '#6b7fa3', 'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 9], 'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0], 'fill-extrusion-opacity': .88 } });
  s.sources.點 = { type: 'geojson', data: { type: 'FeatureCollection', features: [] } };
  s.layers.push({ id: '點', type: 'circle', source: '點', minzoom: 11, filter: ['!', ['has', '圖']], paint: { 'circle-color': ['get', '色'], 'circle-radius': ['interpolate', ['linear'], ['zoom'], 12, 5, 16, 15], 'circle-stroke-color': '#fff', 'circle-stroke-width': 2 } },
    { id: '點字', type: 'symbol', source: '點', minzoom: 14.5, layout: { 'text-field': ['get', '字'], 'text-font': 字型, 'text-size': 14, 'text-allow-overlap': true, 'text-ignore-placement': true }, paint: { 'text-color': '#1a1000' } },
    { id: '點圖', type: 'symbol', source: '點', minzoom: 11, filter: ['has', '圖'], layout: { 'icon-image': ['get', '圖'], 'icon-size': ['interpolate', ['linear'], ['zoom'], 12, .5, 16, 1.5], 'icon-allow-overlap': true, 'icon-ignore-placement': true } });
  return s;
}
export class 景 {
  constructor(el, { 拖, 壞 }) { this.el = el; this.拖 = 拖; this.壞 = 壞; this.跟 = true; this.向 = 0; this.好 = false; }
  async 開(中) {
    this.圖 = new M.Map({ container: this.el, style: await 樣式(), center: [中.lng, 中.lat], zoom: 16, pitch: 58, maxPitch: 65, attributionControl: false, fadeDuration: 0, pixelRatio: Math.min(2, devicePixelRatio) });
    this.圖.on('error', e => { console.log('地圖', e.error?.message); if (!this.好) this.壞(); });
    this.圖.on('load', async () => { this.有圖 = await 載圖(); for (const k in this.有圖) this.加圖(k, this.有圖[k]); this.好 = true; if (this.點料) this.放點(this.點料); this.壞(false); });
    this.圖.on('dragstart', () => { this.跟 = false; this.拖時 = Date.now(); this.拖(); });
    this.圖.on('dragend', () => { this.拖時 = Date.now(); });
    const d = document.createElement('div'); d.className = '我車'; const 圖 = this.車圖 = document.createElement('i'), 試 = new Image(); d.append(圖); // 72 個方向的 3D 車，由 車標模型/產生車標.cjs 算出來
    試.onerror = () => { d.innerHTML = '<svg viewBox="0 0 54 54"><path d="M27 8 42 43 27 35 12 43z" fill="#3d9bff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>'; }; 試.src = '車標.webp'; // 車圖載不到就用箭頭
    this.圖.on('rotate', () => this.轉車()); this.圖.on('zoom', () => this.縮車()); this.縮車();
    this.車 = new M.Marker({ element: d, rotationAlignment: 'viewport', pitchAlignment: 'viewport' });
    this.留白();
  }
  留白(條) { // 車擺在資訊條上方，不能被蓋住；橫放時資訊條在左下，車就靠右邊
    const a = this.el.getBoundingClientRect(), h = a.height, 橫 = a.width > h, y = 橫 || !條?.height ? h * .6 : Math.max(h * .3, 條.top - a.top - 64), 左 = 橫 && 條 ? Math.round(條.right) : 0;
    const v = { top: Math.max(0, Math.round(2 * y - h)), bottom: Math.max(0, Math.round(h - 2 * y)), left: 左, right: 左 ? 110 : 0 }, k = JSON.stringify(v);
    if (k === this.白 || !this.圖) return; this.白 = k; if (this.跟 && this.位) this.圖.jumpTo({ center: this.位, padding: v }); else this.圖.setPadding(v);
  }
  加圖(k, c) { this.圖.addImage(k, c.getContext('2d').getImageData(0, 0, 96, 96), { pixelRatio: 4 }); }
  放點(L) { this.點料 = L; if (!this.好) return; const 限名 = p => (p.圖 === '區間' ? '區' : '限') + p.限; for (const p of L) if (p.限 && !this.有圖[限名(p)]) this.加圖(限名(p), this.有圖[限名(p)] = 限速圖(p.限, p.圖 === '區間')); this.圖.getSource('點').setData({ type: 'FeatureCollection', features: L.map(p => ({ type: 'Feature', geometry: { type: 'Point', coordinates: [p.lng, p.lat] }, properties: { 色: p.色, 字: p.字 ?? '', ...(p.限 ? { 圖: 限名(p) } : this.有圖[p.圖] ? { 圖: p.圖 } : {}) } })) }); }
  走(p, 向, 速) { // 每次定位叫一次；停著不動就不重畫，省電
    if (!this.圖) return; const 到 = [p.lng, p.lat], 舊 = this.位; if (向 != null) this.向 = 向;
    if (!舊) this.車.setLngLat(到).addTo(this.圖); this.位 = 到; this.車.setLngLat(到); this.轉車();
    if (!this.跟 && 速 > 10 && Date.now() - this.拖時 > 15000) this.回(); // 開車時手指碰到，過一會自己跟回來
    if (!this.跟 || (舊 && Math.abs(舊[0] - 到[0]) + Math.abs(舊[1] - 到[1]) < 2e-5 && Math.abs((this.向 - this.圖.getBearing() + 540) % 360 - 180) < 3)) return;
    let n = this.檔 ?? 0; while (n < 2 && 速 > [45, 80][n] + 4) n++; while (n && 速 < [45, 80][n - 1] - 4) n--; this.檔 = n; // 多差 4 公里才換，不然在 80 上下地圖會一直忽大忽小
    const 看 = { center: 到, bearing: this.向, pitch: 58, zoom: [16.6, 16, 15.3][n] };
    if (舊) this.圖.easeTo({ ...看, duration: 1000, easing: t => t }); else this.圖.jumpTo(看);
  }
  轉車() { const n = ((Math.round((this.向 - this.圖.getBearing()) / 5) % 72) + 72) % 72; if (n !== this.格) { this.格 = n; this.車圖.style.backgroundPosition = `${n % 12 / 11 * 100}% ${Math.floor(n / 12) / 5 * 100}%`; } } // 車頭方向減掉地圖轉的角度，挑對應那一格
  縮車() { const k = Math.max(.5, Math.min(1, 2 ** (this.圖.getZoom() - 15.3))).toFixed(3); if (k !== this.倍) { this.倍 = k; this.車圖.style.transform = `scale(${k})`; } } // 開車視角（15.3 以上）原大小，地圖拉遠車跟著變小，最小一半才看得到
  回() { this.跟 = true; this.拖(); if (this.位) this.圖?.easeTo({ center: this.位, bearing: this.向, zoom: Math.max(16, this.圖.getZoom()), duration: 500 }); }
  關() { this.圖?.remove(); this.圖 = null; }
}
