// 地圖上各類測速點的圖示（2027-01-02 用戶選 A「像實物」）；地點頁圖例、地點頁地圖、警報頁地圖共用這一份
const 腳 = 'M12 12 6 22.500M12 12v10.500M12 12l6 10.500', 架 = 'M5 21v-6h6';
const 形 = {
  固定: '<path d="M12 14v9" stroke="#fff" stroke-width="4.500"/><path d="M12 14v9" stroke="#555" stroke-width="2.500"/><rect x="2.500" y="3.500" width="19" height="12" rx="2.500" fill="#ff9500" stroke="#fff" stroke-width="1.500"/><circle cx="9.500" cy="9.500" r="3.800" fill="#fff"/><circle cx="9.500" cy="9.500" r="2.400" fill="#1c1c1e"/><rect x="15.300" y="6.500" width="3.700" height="3.700" rx=".8" fill="#fff"/>',
  移動: `<path d="${腳}" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="${腳}" stroke="#333" stroke-width="2" stroke-linecap="round"/><rect x="4" y="2" width="16" height="11" rx="2.500" fill="#ffd60a" stroke="#fff" stroke-width="1.500"/><circle cx="12" cy="7.500" r="3.400" fill="#1c1c1e"/><circle cx="12" cy="7.500" r="1.300" fill="#fff"/>`,
  紅燈: '<rect x="6.500" y="1.500" width="11" height="21" rx="4.500" fill="#1c1c1e" stroke="#fff" stroke-width="1.500"/><circle cx="12" cy="6.600" r="2.500" fill="#ff3b30"/><circle cx="12" cy="12" r="2.500" fill="#ffcc00"/><circle cx="12" cy="17.400" r="2.500" fill="#34c759"/>',
  科技: `<path d="${架}" stroke="#fff" stroke-width="4.500"/><path d="${架}" stroke="#555" stroke-width="2.200"/><g transform="rotate(14 12 9)"><rect x="3" y="4.500" width="18" height="9" rx="3" fill="#4db2ff" stroke="#fff" stroke-width="1.500"/><circle cx="16.500" cy="9" r="2.300" fill="#1c1c1e"/></g>`,
};
形.違停 = 形.科技;
形.噪音 = '<path d="M12 14v9" stroke="#fff" stroke-width="4.500"/><path d="M12 14v9" stroke="#555" stroke-width="2.200"/><rect x="2" y="2.500" width="20" height="13.500" rx="3" fill="#8f55f5" stroke="#fff" stroke-width="1.500"/><path d="M5.500 7.500h2.500l3.500-2.700v9L8 11H5.500z" fill="#fff"/><path d="M14 7c1.200 1.300 1.200 3.200 0 4.500M16.500 5.200c2.300 2.300 2.300 5.800 0 8.100" stroke="#fff" stroke-width="1.500" stroke-linecap="round"/>';
const 牌 = (字, 底, 色) => `<path d="M12 15v8" stroke="#fff" stroke-width="4.500"/><path d="M12 15v8" stroke="#555" stroke-width="2.200"/><rect x=".8" y="2.500" width="22.400" height="13.500" rx="2.500" fill="${底}" stroke="#fff" stroke-width="1.500"/><text x="12" y="12.900" text-anchor="middle" font-family="-apple-system,PingFang TC,sans-serif" font-size="9.500" font-weight="800" fill="${色}">${字}</text>`;
形.區間 = 牌('區間', '#008f88', '#fff'); 形.區終 = 牌('終點', '#fff', '#00655f');
// 警報頁地圖上的店家（2027-01-02 學 R8 Companion 的配色）
const 圓牌 = (色, 裡) => `<circle cx="12" cy="12" r="10.500" fill="${色}" stroke="#1d2638" stroke-width="1.600"/><g stroke="#1d2638" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">${裡}</g>`;
const 店形 = {
  食: 圓牌('#f59a5f', '<path d="M8 6.500v3a1.700 1.700 0 0 0 3.400 0v-3M9.700 6.500V17.500M15 17.500V6.500c-1.800 1-2 3.500-2 6h2"/>'),
  店: 圓牌('#e9cf62', '<path d="M7 10v7h10v-7M6 10l1.300-3.500h9.400L18 10zM10.500 17v-3.500h3V17"/>'),
  園: 圓牌('#7fd481', '<path d="M12 18v-5"/><path d="M12 5.500c3.300 0 4.600 2.200 4 4.300-.5 2.200-2.200 3-4 3s-3.500-.8-4-3c-.6-2.100.7-4.300 4-4.300z" fill="#1d2638"/>'),
  灰: 圓牌('#c9ced6', '<circle cx="12" cy="12" r="2.400" fill="#1d2638"/>'),
};
export const 圖標 = 類 => `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">${形[類] ?? 店形[類]}</svg>`;
// 限速牌：白底紅圈黑字，跟路上的一樣
export const 限速圖 = (n, 區間) => { const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d'), 圓 = (r, f) => { x.fillStyle = f; x.beginPath(); x.arc(48, 48, r, 0, 7); x.fill(); }; 圓(47, '#fff'); 圓(44, '#d5141c'); 圓(33, '#fff'); x.fillStyle = '#111'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.font = `800 ${String(n).length > 2 ? 33 : 43}px -apple-system, Helvetica, Arial, sans-serif`; const m = x.measureText(n); x.fillText(n, 48, 48 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); if (區間) { x.fillStyle = '#fff'; x.fillRect(8, 64, 80, 32); x.fillStyle = '#008f88'; x.fillRect(11, 67, 74, 27); x.fillStyle = '#fff'; x.font = '800 24px -apple-system, "PingFang TC", sans-serif'; x.fillText('區間', 48, 89); } return c; };
let 備;
// 畫地圖用的點陣圖 { 類: canvas }；先照 96px 畫好，縮小才不糊。有一張載不到就整個放棄，呼叫的人改畫圓點
export const 載圖 = () => 備 ??= Promise.all(Object.keys({ ...形, ...店形 }).map(k => new Promise((好, 壞) => {
  const i = new Image(); i.onerror = 壞; i.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 96; c.getContext('2d').drawImage(i, 0, 0, 96, 96); 好([k, c]); };
  i.src = 'data:image/svg+xml,' + encodeURIComponent(圖標(k).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" '));
}))).then(Object.fromEntries).catch(() => { 備 = null; return {}; });
