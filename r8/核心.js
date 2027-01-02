// R8 藍牙資料的解讀與靜音判斷。純計算、不碰畫面，方便測試。
// 協定參考：github.com/AegisX86/UnidenR8wlink（MIT）、Nygman212/radar-detector-protocols（MIT）、wolfson292/uniden_r8
export const UUID = {
  data: '18424398-7cbc-11e9-8f9e-2a86e4085a59', cmd: '1842467c-7cbc-11e9-8f9e-2a86e4085a59',
  設定: '2d86686a-53dc-25b3-0c4a-f0e10c8dee20', 警報: '6eb675ab-8bd1-1b9a-7444-621e52ec6823',
  狀態: '6c290d2e-1c03-aca1-ab48-a9b908bae79e', 指令: '2c86686a-53dc-25b3-0c4a-f0e10c8dee20',
  回覆: '5987b4ef-3bfa-76a8-e642-92933c31434f',
};
const 雷射槍 = ['一般雷射','LTI 20/20','Stalker','RIEGL','Laser Ally','Kustom','Atlanta','Laveg','SL700','SCS-102','TraffiPat','TruSpeed S','Stealth','TruCam','XLR','DragonEye 小型','DragonEye 大型','PoliScan','Traffistar S350','Vitronic PoliScan'];
export const 靜音名稱 = { 2: '已靜音', 3: '靜音記憶', 4: '自動靜音記憶', 5: '阻擋靜音', 6: '低速靜音' };
export const 方向名稱 = { F: '前方', S: '側面', R: '後方' };

// 五格：R4／R4w 的強度只有 5 格（原廠說明書），換算成 8 格，「6 格以上一定叫」這些規則才一樣；R4 的 4 格＝6
export function 解警報(text, 五格 = false) {
  const out = [];
  for (const seg of text.replace(/\0/g, '').trim().split('&')) {
    const f = seg.split(',');
    if (f[0] !== '1' || f.length < 8) continue;
    const raw = f[2].trim().toUpperCase();
    const 雷射 = raw === 'LASER';
    const pop = raw.includes('POP');
    const band = raw.startsWith('KA') ? 'Ka' : 雷射 ? '雷射' : /^(RT|GT)\d/.test(raw) ? 'Gatso' : raw.replace(' POP', '');
    const ghz = parseFloat(f[5]);
    out.push({
      band, pop, 雷射, bars: Math.min(8, 五格 ? Math.round((+f[3] || 0) * 1.6 - .2) || 0 : +f[3] || 0), raw: +f[4] || 0,
      mhz: !雷射 && ghz > 1 ? Math.round(ghz * 1000) : 0,
      槍: 雷射 ? 雷射槍[+f[5]] ?? `代碼 ${f[5]}` : '',
      dir: 方向名稱[f[6]] ? f[6] : '', mute: +f[7] || 1,
    });
  }
  return out;
}

export function 解狀態(text) {
  const f = text.replace(/\0/g, '').trim().split('&');
  if (f.length < 3) return null;
  const g = f[2].split(','), 定位 = g[3] === 'C', p = f[1].split(',');
  return {
    volt: parseFloat(f[0]) || null, 定位,
    heading: 定位 ? g[0] : '', speed: 定位 ? +g[1] : null, alt: 定位 ? +g[2] : null,
    相機: p.length >= 2 ? { 種類: p[0], 距離: +p[1], 限速: +p[2] || 0 } : null,
  };
}

// ---- 設定 ----
// R4／R4w 跟 R8 編號一樣、選項不一樣的設定（原廠 APP 對照表＋R4w 說明書）；R8 一律原封不動傳回去。
// Ka 阻擋方式：R4 到底有沒有「-P」兩份資料講法相反，差一格就會寫錯，確認前只給看不給改
const R4少 = { 103: 5, 180: 6, 67: 2, ...Object.fromEntries([141, 145, 149, 153, 157, 161, 165, 169].map(w => [w, 14])), ...Object.fromEntries([59, 60, 61, 62, 63].map(w => [w, 8])) };
// R4 沒有的：後方天線、方向箭頭、方向光條、阻擋的方向（R4w 說明書＋車友 R4 原廠 APP 截圖 2027-01-02 都沒有），機器就算有回報也不列
const R4無 = new Set([6, 79, 54, 55, 56, 57, 58, 177, 178, 179, 182, 183, 184, 185, 142, 146, 150, 154, 158, 162, 166, 170, 209, 213, ...Array.from({ length: 20 }, (_, i) => 118 + i)]);
export const 顯格 = (n, 是R4) => 是R4 ? Math.round((n + .2) / 1.6) : n; // 換算過的 8 格變回 R4 機器上的 5 格，只用在顯示
export const 機設 = (d, 是R4) => !是R4 ? d : R4無.has(d.w) ? null : R4少[d.w] ? { ...d, o: d.o.slice(0, R4少[d.w]) } : d.w === 208 || d.w === 212 ? { ...d, o: d.o.slice(0, 3), 鎖: true, t: 'R4 的選項還在確認，請直接在機器上改' } : d;
// 舊韌體沒有後面的項目，資料會比較短：讀不到一律當沒有，不能算出 NaN 又寫回機器
export const 讀設定 = (blob, d) => d.hz ? (blob[d.r] === 255 || blob[d.r + 1] === undefined ? null : blob[d.r] * 256 + blob[d.r + 1]) : (blob[d.r] === 255 || blob[d.r] === undefined ? null : blob[d.r]);
export function 設定指令(d, v) {
  if (d.act) v = 1;
  else {
    const [lo, hi] = d.hz ?? (d.spd ? [0, 200] : [0, d.o.length - 1]);
    if (!Number.isInteger(v) || v < lo || v > hi) throw new RangeError(`${d.n} 的值 ${v} 超出範圍`);
  }
  return `BTreqSETC:${d.w}=${v}`;
}
// 還原順序：速度單位、城市模式、GPS 會連帶改掉別的設定，要先寫
export const 還原順序 = list => [...list].sort((a, b) => ([68, 1, 7].includes(b.w) - [68, 1, 7].includes(a.w)));

// ---- 地理 ----
export function 距離(a, b) {
  const R = 6371000, r = Math.PI / 180, x = (b.lng - a.lng) * r * Math.cos((a.lat + b.lat) / 2 * r), y = (b.lat - a.lat) * r;
  return Math.hypot(x, y) * R;
}
export const 方位角 = (a, b) => (Math.atan2((b.lng - a.lng) * Math.cos(a.lat * Math.PI / 180), b.lat - a.lat) * 180 / Math.PI + 360) % 360;
export const 角差 = (a, b) => Math.abs((a - b + 540) % 360 - 180);

export const 預設 = {
  Ka秒: 12, Ka秒開: false, 固定: true, 固定距: 500, 紅燈: true, 移動: true, 科技: false, 違停: false, 噪音: true, K秒: 8, K秒開: false, X秒: 5, X秒開: true, 變強: 6, 變強開: true,
  低速: 30, 低速開: true, 低速含K: false, 低速含Ka: false, 弱訊號: false, 跟車: false, 後K: false, 後X: true,
  桿超: true, 桿倒: true, // 測速桿：超過那裡的速限才警告；快到時響一聲、通過後講一句
  學習K: true, 同步R8: false, 畫紀錄: true, 過去提醒: true,
  地圖: true, 強度條: true, 走勢: true, 閃爍: true, 公制: true,
  語音: true, 語音量: 100, 語速: 110, 語音Ka: false, 語音K: true, 語音X: true, 說頻率: false, 說K數: true, 說方向: true, 說分類: true, 說強度: true, 說多個: true, 說連線: true, 說解除: false, 說地點: true,
  雷射: false, // 用戶車上有防護罩：預設不顯示、不唸、不記錄
  延遲: 0, 提示音: false, 超速: 110, 超速開: false,
  詞338: 'K A 三三八', 詞347: 'K A 三四七', 詞355: 'K A 三五五', 詞Ka: 'K A 頻', 詞雷射: '雷射！雷射！', 詞K: 'K 頻', 詞X: 'X 頻',
};
const 可學 = b => b === 'K' || b === 'X';
const 同訊號 = (a, b) => a.band === b.band && (a.雷射 || Math.abs(a.mhz - b.mhz) <= 5);

// 紀錄存起來時只留值、不重複寫欄名，省一半空間。展紀錄 也看得懂以前的存法。欄只能往後加，不能換順序
export const 紀錄上限 = 10000, 學會次 = 5, 學會天 = 3; // 響過 5 次、分散在 3 天才當誤報：固定地點抓超速的警察比較不會被學進去
const 欄 = ['時', '秒', 'band', 'mhz', '槍', '峰', 'dir', '速', '因', 'lat', 'lng', '報', '走', '始', '段', '型', '語'], 六 = v => typeof v === 'number' ? Math.round(v * 1e6) / 1e6 : null;
export const 縮紀錄 = L => L.map(r => { const a = 欄.map(k => k === 'lat' || k === 'lng' ? 六(r[k]) : r[k] ?? null); while (a.length > 11 && a.at(-1) == null) a.pop(); return a; });
export const 展紀錄 = L => (Array.isArray(L) ? L : []).filter(r => r && typeof r === 'object').map(r => { if (!Array.isArray(r)) return r; const o = {}; 欄.forEach((k, i) => { if ((k !== '報' && k !== '走' && k !== '始' && k !== '段' && k !== '型' && k !== '語') || r[i]) o[k] = r[i] ?? (k === '槍' || k === 'dir' || k === '因' ? '' : null); }); return o; });

// 語音結果（見 語音隊.js，另外 免＝設定不唸）。同一個訊號唸過好幾次就留最好的那次：有一次唸完就算有唸到
const 語序 = '免過切啞猜完', 好語 = (a, b) => !a ? b : !b ? a : 語序.indexOf(b) > 語序.indexOf(a) ? b : a;
// 同一個訊號斷斷續續：同頻率、隔不到 1 分鐘、差不到 500 公尺就併成一筆，一筆最長 10 分鐘（停在自動門旁邊才不會併成好幾小時）。標過的以標的為準，兩筆標得不一樣就不併。舊＝先響的
const 可併 = (舊, 新) => 舊.band === 新.band && 舊.band !== '雷射' && Math.abs(舊.mhz - 新.mhz) <= 3 && 新.時 >= 舊.時 && 新.時 - 舊.時 < 600e3 && 新.時 - (舊.時 + 舊.秒 * 1000) < 60e3 && !(舊.報 && 新.報) && (舊.lat == null) === (新.lat == null) && (舊.lat == null || 距離(舊, 新) < 500);
const 併 = (舊, 新) => {
  const 強 = 新.峰 > 舊.峰 ? 新 : 舊, r = { ...舊, mhz: 舊.報 ? 舊.mhz : 新.報 ? 新.mhz : 強.mhz, 秒: Math.max(舊.秒, Math.round((新.時 - 舊.時) / 1000) + 新.秒), 峰: 強.峰, 速: 強.速, lat: 強.lat, lng: 強.lng, 因: 舊.因 && 新.因 ? 舊.因 : '', 段: (舊.段 ?? 1) + (新.段 ?? 1) };
  const 報 = 舊.報 ?? 新.報, 走 = (舊.走 ?? 0) + (新.走 ?? 0), 始 = 舊.始 ?? 新.始, 語 = 好語(舊.語, 新.語), 型 = [舊.型, 新.型].includes('升') ? '升' : 舊.型 ?? 新.型; if (型) r.型 = 型; if (報) r.報 = 報; if (走) r.走 = 走; if (始) r.始 = 始; if (語) r.語 = 語; return r;
};
export const 合紀錄 = L => { const 出 = []; for (const r of [...L].reverse()) { let i = -1; for (let j = 出.length - 1; j >= Math.max(0, 出.length - 8); j--) if (可併(出[j], r)) { i = j; break; } if (i < 0) 出.push(r); else 出.push(併(出.splice(i, 1)[0], r)); } return 出.reverse(); }; // 新的在前

// 產生執法點.py 的種類 → [唸的名稱, 哪個開關管]
const 執法種 = { S: ['測速照相', '固定'], SR: ['測速兼闖紅燈照相', '固定'], R: ['闖紅燈照相', '紅燈'], C: ['違規照相', '紅燈'], M: ['常有移動測速', '移動'], T: ['科技執法', '科技'], P: ['違規停車科技執法', '違停'] };
const 執法級 = { 固定: 3, 移動: 2, 紅燈: 1, 科技: 0, 違停: 0, 噪音: 0 };

// 引擎：餵進警報／位置，吐出事件；自己不播音、不送藍牙
export const 寬 = 10; // 超過速限 10 公里以上才算超速提醒（2027-01-02 用戶）
const 異層 = (a, b) => !!a.層 && !!b.層 && a.層 !== b.層; // 一支在高架、一支在平面：兩支都要講
// 來路的折線：點是 [緯差, 經差]×1e5，以桿子為原點。尾端離桿子幾公尺、某一點離折線幾公尺
const 尾距 = (g, l) => { const z = l[l.length - 1]; return Math.hypot(z[0], z[1] * Math.cos(g.lat * Math.PI / 180)) * 1.112; };
const 離線 = (g, l, z) => { const c = Math.cos(g.lat * Math.PI / 180); let m = 1e9; for (let i = 1; i < l.length; i++) { const [a, b] = l[i - 1], dy = l[i][0] - a, dx = (l[i][1] - b) * c, 長 = dx * dx + dy * dy; if (!長) continue; const py = z[0] - a, px = (z[1] - b) * c, t = Math.max(0, Math.min(1, (px * dx + py * dy) / 長)); m = Math.min(m, Math.hypot(px - dx * t, py - dy * t) * 1.112); } return m; };
export class 引擎 {
  constructor({ 偏好 = {}, 鎖點 = [], 地點 = [], 紀錄 = [], 固定點 = [], 執法點 = [], 車友 = {}, 頻率 = [], 頻率表 = [], 區間表 = [], 不靜區 = [], 噪音點 = [], 噪音路 = [], 測速路 = [], 來路 = {}, 層 = {} } = {}) {
    this.來路 = 來路;
    this.不靜格 = new Map(); for (const [a, b] of 不靜區) { const k = Math.floor(a * 250) + ',' + Math.floor(b * 250); if (!this.不靜格.has(k)) this.不靜格.set(k, []); this.不靜格.get(k).push({ lat: a, lng: b }); }
    this.頻率表 = 頻率表;
    this.頻率 = 頻率;
    this.固定點 = 固定點.map(([lat, lng, 速限, 向, 區間, 說明]) => ({ lat, lng, 速限, 向, 說明, 名: 區間 ? '區間測速' : '測速照相', 類: '固定', 固定: true }));
    this.執法點 = []; const 兼 = new Set(); // 各縣市警察局公布的。會測速的併進固定點（一樣受保護、不會被靜音），其他的分開
    for (const [lat, lng, 速限, 向, 種, 地, 他] of 執法點) {
      if (種 === 'B') { 兼.add(lat + ',' + lng); continue; }
      const [名, 類] = 執法種[種] ?? []; if (!名) continue;
      const g = { lat, lng, 速限: 種 === 'R' || 種 === 'C' ? 0 : 速限, 向, 說明: 地 + (他 ? `，也抓${他}` : ''), 名: 種 === 'T' && 他 ? `${名}，${他.split('、').slice(0, 2).join('、')}` : 名, 類, 固定: true };
      (類 === '固定' ? this.固定點 : this.執法點).push(g);
    }
    // 同一個地方快車道、慢車道各一支（高雄中門路；臺灣大道四段那支 2027-01-02 用戶說其實在宿舍30棟對面，已分開）：分不出車子在哪個車道，合起來講一次，兩個速限都講
    for (const 慢 of this.固定點) if (/慢車道/.test(慢.說明) && !/慢車道速限|快、慢/.test(慢.說明)) { const 快 = this.固定點.find(g => g !== 慢 && !/慢車道/.test(g.說明) && g.速限 > 慢.速限 && g.名 !== '區間測速' && Math.abs(g.lat - 慢.lat) < .001 && 距離(g, 慢) < 60 && (g.向 < 0 || 慢.向 < 0 || 角差(g.向, 慢.向) < 60)); if (快) { 快.慢 = 慢.速限; 慢.併 = 快; } else if (慢.名 === '測速照相' && !/慢車道外側/.test(慢.說明)) 慢.慢道 = true; } // 只拍慢車道的要講出來，不然在快車道會以為速限變 40
    for (const g of this.固定點) if (g.名 === '測速照相' && 兼.has(g.lat + ',' + g.lng)) g.名 = 執法種.SR[0];
    // 車友量過的固定桿頻率：只在那支桿子附近才算數，因為同一個頻率在別處常是車子的盲點偵測。官方名單沒有的桿子補進來
    this.桿 = (車友.桿 ?? []).map(([lat, lng, 頻, 地, 日]) => ({ lat, lng, 頻, 地, 日 }));
    const 官 = this.固定點.slice(); for (const k of this.桿) {
      const 近 = 官.filter(g => Math.abs(g.lat - k.lat) < .004 && Math.abs(g.lng - k.lng) < .004 && 距離(g, k) < 300); if (近.length) { 近.filter(g => 距離(g, k) < 150).forEach(g => { g.頻 = k.頻; }); continue; }
      this.固定點.push({ lat: k.lat, lng: k.lng, 速限: 0, 向: -1, 說明: `車友回報：${k.地}（${k.日}）`, 名: '測速照相', 類: '固定', 固定: true, 頻: k.頻 });
    }
    for (const [lat, lng, 地, 日] of 車友.黑箱 ?? []) if (!this.執法點.some(g => g.類 === '移動' && Math.abs(g.lat - lat) < .002 && 距離(g, { lat, lng }) < 100)) this.執法點.push({ lat, lng, 速限: 0, 向: -1, 說明: `車友回報流動黑箱：${地}（${日}）`, 名: 執法種.M[0], 類: '移動', 固定: true });
    // 聲音照相：不發雷達波，只提醒。臺中只公布路段，開上去才講一次
    for (const [lat, lng, 種, 地] of 噪音點) this.執法點.push({ lat, lng, 速限: 0, 向: -1, 說明: 地, 名: 種 === 'F' ? '噪音偵測' : '常有噪音偵測', 類: '噪音', 固定: true });
    const 成路 = (類, L) => L.map(([名, a]) => {
      const 點 = [], 框 = [90, -90, 180, -180]; for (let i = 0; i < a.length; i += 3) { const [lat, lng, 向] = a.slice(i, i + 3); 點.push({ lat, lng, 向 }); 框[0] = Math.min(框[0], lat); 框[1] = Math.max(框[1], lat); 框[2] = Math.min(框[2], lng); 框[3] = Math.max(框[3], lng); }
      return { 名, 類, 點, 框, 走: 0, 喊: false, 離: 0 };
    });
    this.路段 = 成路('移動', 測速路).concat(成路('噪音', 噪音路));
    this.移動點 = this.執法點.filter(g => g.類 === '移動');
    // 知道兩端的區間：警政署那一點換成兩端的入口。資料裡沒有了（撤掉）就跟著不算
    this.區間 = []; this.區 = null; this.末 = null; const 換掉 = new Set(), 端點 = [];
    for (const [鍵, 名, a, b, 向a, c, d, 向c, 長, 單] of 區間表) {
      const 源 = this.固定點.filter(g => g.名 === '區間測速' && g.說明.includes(鍵)); if (!源.length) continue;
      源.forEach(g => 換掉.add(g)); if (this.區間.some(z => z.入.lat === a && z.入.lng === b && z.出.lat === c)) continue;
      const A = { lat: a, lng: b, 向: 向a }, B = { lat: c, lng: d, 向: 向c }, 共 = { 名, 長, 速限: 源[0].速限 };
      for (const [入, 出] of 單 ? [[A, B]] : [[A, B], [B, A]]) { this.區間.push({ ...共, 入, 出 }); 端點.push({ ...入, 速限: 共.速限, 說明: 源[0].說明, 名: '區間測速', 類: '固定', 固定: true, 端: true }); }
    }
    this.區終 = this.區間.map(z => ({ ...z.出, 說明: z.名 })).filter((g, i, L) => !端點.some(k => 距離(k, g) < 60) && L.findIndex(k => 距離(k, g) < 60) === i); // 只畫在地圖上，不提醒；雙向都抓的兩端都是起點，不另外標
    this.護點 = this.固定點.concat(端點); // 不能自動靜音的地方：警政署原本的點也要算，不能只看換過的兩端
    this.固定點 = this.固定點.filter(g => !換掉.has(g)).concat(端點);
    for (const g of this.固定點.concat(this.執法點)) { const v = 層[g.lat + ',' + g.lng]; if (v) g.層 = v; } // 上下有兩層路的地方：高架、平面，? ＝看不出來
    Object.assign(this, { 偏好: { ...預設, ...偏好 }, 鎖點, 地點, 紀錄 });
    this.唸時 = new Map(); this.追 = []; this.訊號 = []; this.pos = null; this.speed = null; this.course = null;
    this.我靜音 = false; this.手動靜音 = false; this.上次指令 = -1e9;
    this.行程 = null; this.改過 = false; this.在聽 = true; // R8 有在送資料；沒有的話開過去沒響不算數
  }
  開始行程(now) { // 藍牙斷一下、中途停車 30 分鐘內都算同一趟
    if (this.行程 && now - (this.行程.末 ?? this.行程.起) < 30 * 60e3) { this.行程.末 = now; return; }
    this.行程 = { 起: now, 距離: 0, Ka: 0, K: 0, X: 0, 雷射: 0, 其他: 0, 靜音: 0, 停: 0, 靜地: [], 末: now }; }
  // 這趟因為「誤報地點」沒叫的地方，留給人事後檢查有沒有學錯
  記靜(s, now) {
    const k = this.找鎖點(s); if (!k || !this.行程) return; const L = this.行程.靜地 ??= []; let x = L.find(x => x.id === k.id);
    if (!x) { if (L.length >= 100) return; L.push(x = { id: k.id, band: k.band, mhz: k.mhz, lat: k.lat, lng: k.lng, 手動: !!k.手動, 次: 0, 峰: 0 }); }
    if (s.記過 !== x) { s.記過 = x; x.次++; x.時 = now; this.改過 = true; } x.峰 = Math.max(x.峰, s.bars);
  }
  學錯(id) { const k = this.鎖點.find(k => k.id === id); if (!k) return; if (k.手動) this.鎖點 = this.鎖點.filter(x => x !== k); else { k.鎖 = false; k.別學 = true; } this.改過 = true; }
  // 學錯了自己解開：之後照常叫，從頭重學。錯過兩次、或旁邊其實有測速點的，就永遠不再自動靜音
  自解(k, 由, 錯 = 1) {
    k.鎖 = false; k.次 = 1; k.日 = k.日?.slice(-1) ?? []; k.空 = 0; k.錯 = (k.錯 || 0) + 錯; if (k.錯 >= 2) k.別學 = true;
    const x = this.行程?.靜地?.find(x => x.id === k.id); if (x) x.解 = 由; this.改過 = true; return { t: '解開', k, 由 };
  }
  // 學會之後名單才多出來的測速點、你後來標成測速的頻率：這個鎖就是錯的
  鎖錯(k) { return this.近固定(k) || this.近移動(k) ? '附近有測速點' : this.在不靜路(k) ? '這條路有位置不明的測速' : this.對桿(k, k) || this.頻率.some(f => f.類 === '測速' && f.band === k.band && Math.abs(f.mhz - k.mhz) <= f.誤差) ? '頻率跟測速一樣' : ''; }
  漏聽() { for (const k of this.鎖點) if (k._近) k._近.聾 = true; } // 網頁停過：這次經過沒聽到不算數

  // 位置 p={lat,lng,acc}；speed 公里/時（不知道給 null）；course 度
  移動(p, speed, course, now) {
    const ev = [];
    if (p && this.pos) {
      const d = 距離(this.pos, p);
      if (d < 2000 && (speed ?? 0) > 3) { if (this.行程) this.行程.距離 += d; for (const s of this.訊號) s.走 += d; }
    }
    if (p) this.pos = p;
    this.speed = speed; if (course != null) this.course = course;
    if (!p) return ev;
    if (course != null || !this.錨) this.錨 = p; // 手機沒給方向時，用走過的路自己算
    else if (距離(this.錨, p) > 40) { if ((speed ?? 99) > 5) this.course = 方位角(this.錨, p); this.錨 = p; }
    for (const k of this.鎖點) { // 路過鎖點卻沒訊號 → 記一次落空，3 次就忘掉
      if (k.手動 || k.別學) continue;
      const d = 距離(p, k);
      if (d < 80) k._近 = k._近 || { 有: false };
      if (d < 250 && k._近 && !this.在聽) k._近.聾 = true;
      else if (d > 250 && k._近) {
        if (k._近.有) k.空 = 0; else if (!k._近.聾) { if (k.鎖) { k.空 = (k.空 || 0) + 1; if (k.空 >= 2) { ev.push(this.自解(k, '連續兩次經過都沒響，自動門應該每次都響', 0)); } } else if (--k.次 < 1) k.空 = 3; } // 還在學的：沒響就扣一次。警察不會每次都在，自動門會
        delete k._近; this.改過 = true;
      }
    }
    const 剩 = this.鎖點.filter(k => !(k.空 >= 3)); if (剩.length !== this.鎖點.length) this.鎖點 = 剩;
    for (const g of this.地點) {
      const d = 距離(p, g);
      if (!g._響 && d < g.距離 && (speed ?? 0) >= (g.車速 || 0) && (this.course == null || d < 60 || 角差(this.course, 方位角(p, g)) < 60)) { g._響 = true; this.唸時.set(g, now); ev.push({ t: '地點', g, d }); }
      else if (g._響 && d > g.距離 + 300) g._響 = false;
      else if (g._響 && (speed ?? 0) >= (g.車速 || 0) && this.該再唸(g, d, p, now, g.距離)) ev.push({ t: '地點', g, d, 再: true });
    }
    ev.push(...this.跑桿(p, now), ...this.找固定(p, now)); if (this.偏好.固定) ev.push(...this.跑區間(p, now)); else this.區 = null; ev.push(...this.跑路段(p, now));
    if (ev.some(e => e.t === '地點')) for (const e of ev) if (e.t === '桿過') e.接 = true;
    return ev;
  }
  // 區間測速的平均車速：過起點線開始計時，過終點線結束。隧道裡沒定位，出來後用整段長度補算
  跑區間(p, now) {
    const 末 = this.末, 步 = 末 ? 距離(末.p, p) : 0; if (末 && 步 < 1 && !this.區) return [];
    if (!末 || 步 >= 1) this.末 = { p, 時: now };
    const 投 = (o, 向, q) => { const d = 距離(o, q), a = (方位角(o, q) - 向) * Math.PI / 180; return [d * Math.cos(a), Math.abs(d * Math.sin(a))]; }; // [沿路, 偏離]
    const ev = [], z = this.區;
    if (z) {
      const 斷 = now - z.見 > 6000; z.見 = now; if (步 >= 1) z.走 += 步;
      const 秒 = (now - z.起) / 1000, [過, 偏] = 投(z.出, z.出.向 + 180, p), [進] = 投(z.入, z.入.向, p);
      if (過 > 0 && 過 < (斷 ? 1500 : 250) && 偏 < (斷 ? 600 : 150) && z.走 > z.長 * .6) { this.區 = null; ev.push({ t: '區出', z, 均: Math.round((z.長 + 過) / 秒 * 3.6) }); }
      else if (z.走 > z.長 * 1.25 + 600 || 秒 > 3600 || 距離(p, z.入) > z.長 + 500 || (進 < -50 && z.走 < 600)) this.區 = null; // 中途轉走、回頭：不算了
      else if (秒 > 15) {
        z.均 = Math.round(z.走 / 秒 * 3.6);
        if (z.速限 && z.均 > z.速限 + 寬 && !z.喊) { z.喊 = true; ev.push({ t: '區超', z, 均: z.均 }); } else if (z.均 < z.速限 + 寬 - 3) z.喊 = false;
      }
    }
    // 新舊兩條路並排（台9丁和中仁隧道）：剛進區間又經過另一段更貼近的入口，換成那一段
    const 剛 = this.區; if ((!剛 || 剛.走 < 800) && 末 && 步 >= 1 && 步 < 12000 && this.course != null) for (const g of this.區間) {
      if (Math.abs(g.入.lat - p.lat) > .01 || Math.abs(g.入.lng - p.lng) > .01 || 角差(this.course, g.入.向) > 50) continue;
      const [進, 偏] = 投(g.入, g.入.向, p), [前] = 投(g.入, g.入.向, 末.p);
      if (!(進 > 0 && 進 < 200 && 前 <= 0 && 偏 < 80) || 剛 && (剛.入 === g.入 || 偏 >= 剛.偏)) continue;
      const 隔 = now - 末.時, 早 = 隔 < 6000 ? 隔 * 進 / (進 - 前) : 進 / Math.max(5, (this.speed ?? 60) / 3.6) * 1000; // 過線到現在多久
      this.區 = { ...g, 偏, 起: now - 早, 走: 進, 見: now, 均: null, 喊: false }; ev.push({ t: '區入', z: this.區 }); break;
    }
    return ev;
  }
  // 超過這支桿子的速限了嗎（四捨五入後才比，不會唸出「速限 70，現在 70」）
  // 只拍慢車道的不算：不知道車子在哪個車道，開快車道會被亂唸超速（2027-01-02 用戶）
  桿超速(限, g) { return !!限 && !g?.慢道 && this.speed != null && Math.round(this.speed) > 限 + 寬; }
  // 已經提醒過的測速桿：一路追到開過去。同一支最多警告超速兩次（一次剛超過、一次快到時），降下來又衝上去才會再講
  跑桿(p, now) {
    if (!this.偏好.固定) { this.追 = []; return []; }
    const ev = [], { 桿超, 桿倒 } = this.偏好;
    this.追 = this.追.filter(t => {
      const d = 距離(p, t.g), 前 = t.前, 步 = 距離(前, p); t.前 = p;
      // 兩次定位之間離桿子最近多少：車快時一秒跑 30 公尺，只看定位點會漏
      let 近 = Math.min(d, t.近); if (步 > 1) { const r = 距離(前, t.g), a = 角差(方位角(前, p), 方位角(前, t.g)) * Math.PI / 180, 沿 = r * Math.cos(a); if (沿 > 0 && 沿 < 步) 近 = Math.min(近, r * Math.sin(a)); }
      t.近 = 近; t.過頭 = this.course != null && 角差(this.course, 方位角(p, t.g)) > 90;
      if (t.過頭 && 近 < 80) { if (桿倒) ev.push({ t: '桿過', g: t.g, 時: now }); return false; }
      if (d > 近 + 200 || d > this.偏好.固定距 + 400 || d > 100 && this.離路(t.g, p, now) > 8000) return false; // 轉走了、繞開了：不講
      if (t.過頭) return true; // 彎路暫時背對，先等
      const 超 = 桿超 && this.桿超速(t.速限, t.g), 快到 = !t.到 && d < t.到距(this.speed);
      if (快到) t.到 = true;
      if (超 && (!t.超 || (快到 && now - t.喊 > 4000))) { t.超 = true; t.喊 = now; ev.push({ t: '桿超', g: t.g, 速限: t.速限, 追: t }); }
      else if (快到 && !超 && 桿倒) ev.push({ t: '桿近', g: t.g });
      if (t.速限 && this.speed != null && this.speed < t.速限 + 寬 - 5) t.超 = false;
      return true;
    });
    return ev;
  }
  追桿(g, d, p, 唸了, now) {
    const 有 = this.追.find(t => 距離(t.g, g) < 100 && !異層(t.g, g)); if (有) { 有.速限 ||= g.速限; return; } // 同一支桿子常有好幾筆
    const 到距 = 速 => Math.min(this.偏好.固定距 * .6, Math.max(150, Math.min(300, (速 ?? 60) / 3.6 * 8))); // 大約 8 秒前
    const 超 = 唸了 && this.偏好.說地點 && this.桿超速(g.速限, g); // 第一次提醒就會把車速一起唸出來
    this.追.push({ g, 速限: g.速限, 近: d, 前: p, 到距, 到: d < 到距(this.speed), 超, 喊: now, 過頭: false });
  }
  // 只知道是哪條路、不知道確切位置的（移動測速、噪音偵測）：順著那條路開了 120 公尺才算（只是穿過路口不講），離開 5 分鐘以上再回來才會再講
  跑路段(p, now) {
    const ev = []; for (const z of this.路段) {
      if (!this.偏好[z.類]) { z.走 = 0; z.前 = null; continue; }
      const 步 = z.前 ? 距離(z.前, p) : 0; z.前 = p;
      const 在 = this.course != null && p.lat > z.框[0] - .001 && p.lat < z.框[1] + .001 && p.lng > z.框[2] - .001 && p.lng < z.框[3] + .001 && z.點.some(g => Math.abs(g.lat - p.lat) < .0005 && Math.abs(g.lng - p.lng) < .0005 && 距離(p, g) < 35 && Math.abs((this.course - g.向 + 270) % 180 - 90) < 30);
      if (now - z.離 > 300000) z.喊 = false;
      if (!在) { z.走 = 0; continue; }
      z.離 = now; if (步 < 200) z.走 += 步;
      if (!z.喊 && z.走 >= 120) { z.喊 = true; if (!this.執法點.some(g => g.類 === z.類 && g._響 && 距離(p, g) < 1000)) ev.push({ t: '路段', 類: z.類, 名: z.名 }); } // 前面那個點剛唸過就不重複
    }
    return ev;
  }
  // 定位分不出車子在上層還是下層，所以直接講這個點在哪一層（2027-01-02 用戶）
  全名(g, 註 = true) { return g.慢 ? '快慢車道都有測速' : g.慢道 ? '慢車道' + g.名 : g.層 === '?' ? g.名 + (註 ? '，高架或平面不確定' : '') : g.層 ? `${g.層 === '高' ? '高架' : '平面'}${g.名.startsWith('常有') ? '道路' : ''}${g.名}` : g.名; }
  // 車子是不是在「會開到這個點」的路上、而且往它開（2027-01-02 用戶：旁邊另一條路、巷子裡的不要通知）。沒有道路資料的點回 undefined，照舊用前方角度判斷
  路對(g, p = this.pos) { const L = this.在路(g, p); return L && L.length > 0; }
  // 車子現在在哪幾條會開到它的路上。undefined＝沒有資料
  在路(g, p) {
    const L = g._路 ??= (this.來路[g.lat + ',' + g.lng] ?? null)?.map(a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; }) ?? 0; if (!L) return undefined;
    if (!p || this.course == null) return [];
    const c = Math.cos(g.lat * Math.PI / 180), y = (p.lat - g.lat) * 1e5, x = (p.lng - g.lng) * 1e5; // 1 單位＝緯度 1.11 公尺
    return L.filter(l => { for (let i = 1; i < l.length; i++) {
      const [a, b] = l[i - 1], dy = l[i][0] - a, dx = (l[i][1] - b) * c, 長 = dx * dx + dy * dy; if (!長) continue;
      const py = y - a, px = (x - b) * c, t = Math.max(0, Math.min(1, (px * dx + py * dy) / 長));
      if (Math.hypot(px - dx * t, py - dy * t) * 1.112 < 30 && 角差(this.course, Math.atan2(dx, dy) * 180 / Math.PI) < 45) return true;
    } return false; });
  }
  // 來路裡有些是支線，只畫到匯入大路的地方：順著接到會開到桿子的那條
  接(g, l) {
    const 出 = [l]; for (let k = 0; k < 5 && 尾距(g, 出[0]) >= 60; k++) { const 下 = (g._路 || []).filter(m => !出.includes(m) && 尾距(g, m) < 尾距(g, 出[0]) - 15 && 離線(g, m, 出[0][出[0].length - 1]) < 30).sort((a, b) => 尾距(g, a) - 尾距(g, b))[0]; if (!下) break; 出.unshift(下); }
    return 出; // 第一條是最後開到桿子的
  }
  // 是不是拍反方向的。看這條路開到它前面時的方向，不看現在的車頭，山路彎來彎去、從小路轉出來才不會講錯；沒有路的資料才看車頭
  反向(g, p) {
    if (!(g.向 >= 0)) return false;
    const c = Math.cos(g.lat * Math.PI / 180), L = this.在路(g, p)?.map(l => this.接(g, l)[0]);
    if (!L?.length) return 角差(this.course, g.向) > 120;
    return L.every(l => { if (尾距(g, l) > 150) return false; // 接不到桿子：不知道就照正常提醒
      const z = l[l.length - 1]; let i = l.length - 2; while (i > 0 && Math.hypot(z[0] - l[i][0], (z[1] - l[i][1]) * c) < 40) i--; return 角差(Math.atan2((z[1] - l[i][1]) * c, z[0] - l[i][0]) * 180 / Math.PI, g.向) > 120; });
  }
  // 輪到唸的時候已經開過去了嗎。還在會開到它的路上、只是彎道車頭暫時背對的不算
  開過了(g, p = this.pos) { return !!p && this.course != null && 距離(p, g) > 60 && 角差(this.course, 方位角(p, g)) > 90 && this.路對(g, p) !== true; }
  // 開到 g 之前會先經過 甲 嗎（別條路上的不算）
  途中(g, 甲, p) { const L = this.在路(g, p); return !L?.length || L.some(l => this.接(g, l).some(m => 離線(g, m, [(甲.lat - g.lat) * 1e5, (甲.lng - g.lng) * 1e5]) < 50)); }
  離路(g, p, now) { if (this.路對(g, p) !== false) { g._離 = null; return 0; } return now - (g._離 ??= now); } // 離開那條路多久了
  // 太早唸、中間停紅燈或轉彎的（2027-01-02 用戶：向上路上就唸掉了，左轉開到那點前面反而沒聲音）：隔 30 秒以上、真的快到了再唸一次，只補一次
  該再唸(g, d, p, now, 距) {
    const 時 = this.唸時.get(g); if (時 == null || now - 時 < 30000 || this.course == null || !((this.speed ?? 0) > 5)) return false;
    if (this.路對(g, p) === false) return false;
    if (d < 60 || d > Math.min(距 * .6, Math.max(200, Math.min(300, this.speed / 3.6 * 12))) || 角差(this.course, 方位角(p, g)) > 35) return false;
    this.唸時.delete(g); return true;
  }
  // 車快就早點講：至少留 20 秒，最多比設定的多 300 公尺
  提醒距() { return Math.max(this.偏好.固定距, Math.min(this.偏好.固定距 + 300, (this.speed ?? 0) / 3.6 * 20)); }
  // 政府公布的固定測速點。停著不動、還不知道往哪開就先不唸
  找固定(p, now) {
    const 距 = this.提醒距(), 近 = [], 再 = [], 全 = (this.偏好.固定 ? this.固定點 : []).concat(this.執法點.filter(g => this.偏好[g.類]));
    for (const g of 全) {
      if (g.併) continue; // 慢車道那支跟快車道那支一起講
      if (Math.abs(g.lat - p.lat) > .03 || Math.abs(g.lng - p.lng) > .03) { if (g._響) g._響 = false; continue; }
      const d = 距離(p, g);
      if (g.端 && this.course != null && 角差(this.course, g.向) > 120) continue; // 從這端開出來，不是要進去
      if (g._響) {
        if (d > 距 + 300 || d > 150 && this.離路(g, p, now) > 20000) g._響 = false; // 轉去別條路了，之後再開上來要再講
        else if (g._響 === '唸' && !g._對向 && this.該再唸(g, d, p, now, 距)) { const t = this.追.find(t => t.g === g); if (!t || now - t.喊 > 10000) { 再.push({ t: '地點', g, d, 對向: false, 再: true }); if (t) t.喊 = now; } }
        continue;
      }
      if (d >= 距 || this.course == null || !((this.speed ?? 99) > 5) || !(路 => 路 === undefined ? 角差(this.course, 方位角(p, g)) < 60 : 路 || d < 100 && 角差(this.course, 方位角(p, g)) < 30)(this.路對(g, p))) continue; // 定位飄掉、路名對錯時，正前方 100 公尺內還是會講
      近.push({ g, d, 對向: this.反向(g, p) });
    }
    近.sort((a, b) => a.對向 - b.對向 || 執法級[b.g.類] - 執法級[a.g.類] || a.d - b.d);
    const 出 = 再;
    for (let { g, d, 對向 } of 近) { // 同一處常有好幾筆（雙向各一支），只唸一次，而且挑跟你同方向的那支
      const 伴 = 對向 && 全.find(x => x !== g && x.類 === g.類 && !x._響 && !this.反向(x, p) && 距離(x, g) < 100 && !異層(x, g) && this.路對(x, p) !== false);
      if (伴) { g._響 = '略'; g._對向 = true; g = 伴; d = 距離(p, g); 對向 = false; }
      // 前一支測速桿還沒過，先不講後面那支，過了再講，不然兩個速限會搞混（2027-01-02 用戶）。兩支太近（過了才講會來不及）、區間、上下不同層的照舊先講
      const 來得及 = Math.max(150, (this.speed ?? 0) / 3.6 * 7); // 剩 7 秒還沒過就不再等
      if (d > 來得及 && g.類 !== '噪音' && g.名 !== '區間測速' && this.追.some(t => !t.過頭 && t.g !== g && 距離(p, t.g) < d && !異層(t.g, g) && 距離(t.g, g) > 來得及 && this.途中(g, t.g, p))) continue;
      const 唸過 = g.類 !== '噪音' && this.地點.some(x => x._響 && 距離(x, g) < 100) || 全.some(x => x._響 === '唸' && (x.類 === '噪音') === (g.類 === '噪音') && 執法級[x.類] >= 執法級[g.類] && (!x._對向 || 對向) && !異層(x, g) && 距離(x, g) < 100);
      g._響 = 唸過 ? '略' : '唸'; g._對向 = 對向;
      if (g.類 === '固定' && !對向 && g.名 !== '區間測速') this.追桿(g, d, p, !唸過, now); // 區間另外算平均
      if (!唸過) { this.唸時.set(g, now); 出.push({ t: '地點', g, d, 對向 }); }
    }
    return 出;
  }
  附近誤報() { return this.pos ? this.鎖點.filter(k => k.鎖 && 距離(this.pos, k) < 1000).length : 0; }
  過去威脅() { // 自己的紀錄裡，前方 600 公尺內出現過幾次 Ka／雷射
    if (!this.pos || !this.偏好.過去提醒) return 0;
    return this.紀錄.filter(r => (r.band === 'Ka' || (r.band === '雷射' && this.偏好.雷射)) && r.lat != null && 距離(this.pos, r) < 600 && (this.course == null || 距離(this.pos, r) < 80 || 角差(this.course, 方位角(this.pos, r)) < 70)).length;
  }
  找鎖點(s, 含學習 = false) {
    if (!this.pos || s.雷射 || !s.mhz) return null;
    const L = this.鎖點.filter(k => k.band === s.band && Math.abs(k.mhz - s.mhz) <= 5 && 距離(this.pos, k) < (k.遠 ?? 300));
    if (含學習) return L[0] ?? null;
    return L.find(k => k.手動) ?? (this.偏好.學習K && !L.some(k => k.別學) ? L.find(k => k.鎖) : null) ?? null; // 這裡判斷錯過，旁邊重疊的鎖也不能拿來靜音
  }
  // 這個訊號像測速還是干擾？只是「疑似」：干擾只標示、不會因此靜音；兩種都中就當測速
  分類(s, p = this.pos) {
    if (s.雷射 || !s.mhz) return null;
    if (this.對桿(s, p)) return { 類: '測速', 桿: true, 由: '車友在這支固定桿量過一樣的頻率' };
    const 中 = this.頻率.filter(f => f.band === s.band && Math.abs(f.mhz - s.mhz) <= f.誤差), 測 = 中.find(f => f.類 === '測速');
    if (測) return { 類: '測速', 由: 測.源 === '我' ? '你回報過這個頻率' : '頻率清單' };
    if (可學(s.band) || s.band === 'Ka') if (this.近固定(p)) return { 類: '測速', 由: '附近有固定測速點' };
    const 表 = this.頻率表.filter(f => Math.abs(f[0] - s.mhz) <= f[3]), 測次 = 表.reduce((n, f) => n + f[1], 0), 擾次 = 表.reduce((n, f) => n + f[2], 0);
    if (測次) return { 類: '測速', 由: `車友回報測速 ${測次} 次${擾次 ? `、干擾 ${擾次} 次` : ''}` };
    if (!中.length && 擾次) return { 類: '干擾', 由: `車友回報干擾 ${擾次} 次` };
    return 中.length ? { 類: '干擾', 由: 中[0].源 === '我' ? '你回報過這個頻率' : '頻率清單' } : null;
  }
  // 程式自己判斷這個訊號是什麼，由最可靠的證據往下看。只用來標示和唸，不會因此靜音。看不出來就老實說不確定（回 null）
  // x：正在響的訊號，或一筆紀錄；p：在哪裡響的；走：響著的時候車開了幾公尺
  判斷(x, p = this.pos, 走 = x.走 ?? 0) {
    if (x.雷射 || !x.mhz) return null;
    if (x.報) return { 類: x.報, 名: x.報 === '測速' ? '測速' : '干擾', 由: '你標的' };
    if (this.對桿(x, p)) return { 類: '測速', 名: '固定測速桿', 由: '頻率跟這支固定桿量過的一樣' };
    const 我 = this.頻率.filter(f => f.band === x.band && Math.abs(f.mhz - x.mhz) <= f.誤差); if (我.some(f => f.類 === '測速')) return { 類: '測速', 名: '像測速', 由: '你標過是測速' };
    const 證 = this.桿證(x, p); if (證) return 證;
    if (this.近移動(p)) return { 類: '測速', 名: '像移動測速', 由: '這裡常有移動測速' };
    const k = p && this.鎖點.find(k => k.band === x.band && !k.別學 && Math.abs(k.mhz - x.mhz) <= 5 && 距離(p, k) < (k.遠 ?? 300));
    if (k?.手動) return { 類: '干擾', 名: '誤報', 由: '你按過誤報的地方' };
    if (k && k.次 >= 3 && (k.鎖 || (k.日?.length ?? 1) >= 2)) return { 類: '干擾', 名: '像自動門', 由: `同一處響過 ${k.次} 次、分散 ${k.日?.length >= 學會天 ? '3 天以上' : '2 天'}，附近沒有測速點` };
    const 型 = this.型(x); if (型 === '升') return { 類: '測速', 名: '像測速', 標: '越來越強，像測速', 由: '越靠近越強' };
    if (走 > 1500) return { 類: '干擾', 名: '像旁邊的車', 由: `跟著你跑了 ${(走 / 1000).toFixed(1)} 公里，沿路沒有測速點` };
    if (型 === '亂') return { 類: '干擾', 名: '像干擾', 標: '忽有忽無，像干擾', 由: x.段 >= 3 ? `忽有忽無，斷續 ${x.段} 次` : '突然出現又突然沒有，不是越靠近越強' };
    if (我.length || (this.分類(x, p)?.類 === '干擾')) return { 類: '干擾', 名: '像干擾', 由: '這個頻率只有人回報過干擾' };
    return null;
  }
  // 訊號的樣子（2027-01-02 用戶開車經驗）：'升'＝越靠近越強，像測速（自動門也會這樣，所以照樣學：同一處 5 次、分散 3 天就靜音，2027-01-02 用戶定）；'亂'＝突然爆、忽有忽無，像干擾。
  // '亂' 只拿來標示、絕不因此靜音：警察臨時按一下的測速槍也是突然爆。Ka 不標 '亂'
  型(x, 完 = false) {
    if (!x.走勢) return x.型 === '升' ? '升' : x.型 ?? (x.band === 'K' && x.段 >= 3 ? '亂' : null);
    if (x.雷射) return null; if (x.首 <= 3 && x.峰 - x.首 >= 3 && !x.爆 && x.斷 <= 1 && x.峰走 >= 100) return '升';
    return x.band === 'K' && (x.爆 || x.斷 >= 3 || (完 && x.首 >= 4 && x.bars >= 4)) ? '亂' : null;
  }
  // 附近有固定測速點時，訊號真的是它發的嗎？最強的地方要靠近桿子、是開向它、而且越近越強，三樣都有才算；缺哪樣就寫出來
  桿證(x, p) {
    if (!p) return null; const 始 = Array.isArray(x.始) ? { lat: x.始[0], lng: x.始[1], 格: x.始[2] } : x.起點 ? { ...x.起點, 格: x.首 } : null, 峰 = x.峰;
    let 近 = null; for (const g of [...this.護點, ...this.地點]) {
      if (Math.abs(g.lat - p.lat) > .01 || Math.abs(g.lng - p.lng) > .01) continue; const d = 距離(p, g); if (d >= 600) continue;
      const 缺 = []; if (d > 250) 缺.push('太遠'); if (!始) 缺.push('沒記到從哪開始響'); else { if (距離(始, g) - d < 50) 缺.push('沒有越開越近'); if (!(峰 - 始.格 >= 2 || 峰 >= 6)) 缺.push('沒變強'); }
      if (!近 || 缺.length < 近.缺.length || (缺.length === 近.缺.length && d < 近.d)) 近 = { d, 缺 };
    }
    if (!近) return null; const 距 = Math.max(10, Math.round(近.d / 10) * 10);
    return 近.缺.length ? { 類: '不明', 名: '還不確定', 由: `離測速點 ${距} 公尺，${近.缺.join('、')}` } : { 類: '測速', 名: '像測速', 由: `離測速點 ${距} 公尺，越靠近越強` };
  }
  // 這趟每個訊號的判斷，加總給人看
  這趟判斷() { const 數 = new Map(); for (const r of this.紀錄) { if (!this.行程 || r.時 < this.行程.起 - 36e5) break; if (r.時 < this.行程.起 || r.band === '雷射') continue; const 名 = this.判斷(r, r.lat != null ? r : null)?.名 ?? '還不確定'; 數.set(名, (數.get(名) ?? 0) + 1); } return [...數].sort((a, b) => (a[0] === '還不確定') - (b[0] === '還不確定') || b[1] - a[1]); }
  對桿(s, p = this.pos) { return !!p && this.桿.some(k => Math.abs(k.lat - p.lat) < .01 && Math.abs(k.lng - p.lng) < .01 && k.頻.some(([a, b]) => s.mhz >= a - 2 && s.mhz <= b + 2) && 距離(p, k) < 1000); }
  近固定(p, 距 = 600) { return !!p && [this.護點, this.地點].some(L => L.some(g => Math.abs(g.lat - p.lat) < .01 && Math.abs(g.lng - p.lng) < .01 && 距離(p, g) < 距)); }
  在不靜路(p, 距 = 200) { // 這條路有測速、但官方沒寫清楚在哪：整段都不准自動靜音
    if (!p) return false; const a = Math.floor(p.lat * 250), b = Math.floor(p.lng * 250);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (this.不靜格.get((a + i) + ',' + (b + j))?.some(g => 距離(p, g) < 距)) return true;
    return false;
  }
  近路段(p) { return !!p && this.路段.some(z => z.類 === '移動' && p.lat > z.框[0] - .001 && p.lat < z.框[1] + .001 && p.lng > z.框[2] - .001 && p.lng < z.框[3] + .001 && z.點.some(g => 距離(p, g) < 60)); } // 只知道路名的移動測速
  有測速(s, p = this.pos) { return !p || this.近固定(p) || this.近移動(p) || this.近路段(p) || this.在不靜路(p) || this.對桿(s, p); } // 沒定位也當作有
  近移動(p) { return !!p && this.移動點.some(g => Math.abs(g.lat - p.lat) < .004 && 距離(p, g) < 300); } // 警察常擺測速槍的地方：不自動學，免得把真的學掉
  回報(r, 類) { // 對一筆紀錄標「測速／干擾」，再按一次取消
    const 改 = (類, n) => { let f = this.頻率.find(f => f.源 === '我' && f.band === r.band && f.mhz === r.mhz && f.類 === 類); if (!f && n > 0) this.頻率.push(f = { band: r.band, mhz: r.mhz, 誤差: 1, 類, 次: 0, 源: '我' }); if (f) { f.次 += n; if (f.次 <= 0) this.頻率 = this.頻率.filter(x => x !== f); } };
    const 舊 = r.報; if (舊) 改(舊, -1);
    if (舊 === 類) delete r.報; else { r.報 = 類; 改(類, 1); if (類 === '測速') this.鎖點 = this.鎖點.filter(k => k.手動 || k.band !== r.band || Math.abs(k.mhz - r.mhz) > 1); }
    this.改過 = true;
  }
  // 該不該靜音、為什麼。回傳 null＝要叫
  原因(s, now) {
    const o = this.偏好, KX = 可學(s.band);
    if (s.雷射) return null;
    const k = this.找鎖點(s), 像 = this.分類(s)?.類 === '測速';
    if (k && !k.手動 && s.bars > (k.峰 ?? 8) + 2) s.太強 = true; // 比學到的強很多，可能是真的測速：這次照叫到底
    if (k && !k.手動 && (s.bars >= 6 || this.近移動(this.pos) || this.在不靜路(this.pos))) s.必叫 = true; // 自動學的只准靜弱訊號：6 格以上、或車開到流動測速點旁邊，這次就叫到底
    if (k && (k.手動 || (!像 && !s.太強 && !s.必叫))) return '誤報地點';
    if (像) return null; // 像真的測速就一律照叫
    if (s.dir === 'R' && ((s.band === 'K' && o.後K) || (s.band === 'X' && o.後X))) return '後方靜音';
    if (o.低速開 && this.speed != null && this.speed < o.低速 && (s.band === 'X' || (s.band === 'K' && o.低速含K) || (s.band === 'Ka' && o.低速含Ka))) return '低速靜音';
    if (o.變強開 && s.bars >= o.變強) return null;
    if (o.跟車 && s.band === 'K' && s.走 > 1500 && s.峰 < 6 && this.型(s) !== '升' && !this.有測速(s)) return '跟車誤報'; // 旁邊車子的雷達會一直跟著；有一點可能是測速就照叫
    if (o.弱訊號 && KX && s.bars <= 1) return '弱訊號';
    if (o[s.band + '秒開'] && now - s.起 > o[s.band + '秒'] * 1000) return '時間到';
    return null;
  }
  // 每收到一包警報、或每半秒叫一次（list 給 null＝沒有新資料，只重新判斷）
  更新(list, now) {
    const ev = []; if (this.行程 && this.在聽) this.行程.末 = now;
    if (list) {
      if (!this.偏好.雷射) list = list.filter(a => !a.雷射);
      const 配過 = new Set();
      for (const a of list) {
        let s = this.訊號.find(x => !配過.has(x) && 同訊號(x, a));
        if (!s) {
          s = { ...a, 起: now, 起點: this.pos, 峰: 0, 走: 0, 走勢: [], 斷: 0, 新: true, 首: a.bars, 起方向: a.dir };
          this.訊號.push(s);
          if (this.行程) this.行程[['Ka', 'K', 'X', '雷射'].includes(a.band) ? a.band : '其他']++;
        }
        if (s.沒了) s.斷++; if (s.峰 && a.bars - s.bars >= 3) s.爆 = true;
        配過.add(s); Object.assign(s, a, { 在: now, 沒了: false, 末點: this.pos });
        if (a.bars > s.峰) { s.峰 = a.bars; s.峰走 = s.走; s.峰點 = this.pos; s.峰速 = this.speed; }
        s.走勢.push([now, a.raw]); if (s.走勢.length > 60) s.走勢.shift();
        const k = this.找鎖點(s, true); if (k) { if (k._近) k._近.有 = true; else k._近 = { 有: true }; }
      }
      for (const s of this.訊號) if (!配過.has(s)) s.沒了 = true;
    }
    for (const s of this.訊號.filter(s => s.沒了 && now - s.在 > 2000)) { const 學 = this.結束(s, now); if (學) ev.push({ t: '學會', k: 學 }); this.訊號.splice(this.訊號.indexOf(s), 1); }
    const 活 = this.訊號.filter(s => !s.沒了);
    if (!this.訊號.length && this.有過) { this.有過 = false; this.我靜音 = this.手動靜音 = false; ev.push({ t: '解除' }); }
    if (活.length) this.有過 = true;
    for (const s of 活) {
      s.因 = this.原因(s, now);
      if (s.因 === '誤報地點' || s.太強 || s.必叫) for (let k; (k = this.找鎖點(s)) && !k.手動;) { const 錯 = this.鎖錯(k), 由 = 錯 || (s.太強 ? `這次 ${顯格(s.bars, this.五格)} 格，平常最多 ${k.峰 == null ? '?' : 顯格(k.峰, this.五格)} 格` : ''); if (!由) break; ev.push(this.自解(k, 由, 錯 ? 2 : 1)); s.因 = this.原因(s, now); } // 同一處可能有兩個重疊的鎖，要全部解開
      if (s.因) s.曾因 = s.因; if (s.因 === '誤報地點') this.記靜(s, now);
      if (!s.因 && s.mute === 1) s.叫過 = true;
      if (s.新 && !s.因 && s.mute !== 3 && s.mute !== 4 && now - s.起 >= this.偏好.延遲 * 1000) { s.新 = false; ev.push({ t: '新', s }); }
      else if (!s.新 && !s.因 && !s.喊過 && this.偏好.變強開 && s.bars >= this.偏好.變強 && s.峰 > 0 && now - s.起 > 3000 && !s.雷射) { s.喊過 = true; ev.push({ t: '變強', s }); }
    }
    // 機器的靜音是整組一起，所以全部都該靜音才送；有任何一個該叫就取消
    if (活.length && now - this.上次指令 > 2200) {
      const 響 = 活.filter(s => s.mute === 1), 靜 = 活.filter(s => s.mute === 2);
      if (響.length) this.靜是我的 = false; // 有聽到它在叫＝上次的靜音已經解除
      if (!響.length && 靜.length && !this.我靜音) { if (this.靜是我的) this.我靜音 = true; else this.手動靜音 = true; } // 我靜的還沒解開（指令沒送到、斷線、換下一個訊號）：繼續管；不是我靜的才是在機器上按的
      if (!this.手動靜音) {
        if (!this.停手 && 響.length && 活.every(s => s.因 || s.mute >= 3)) { this.我靜音 = this.靜是我的 = true; this.上次指令 = now; if (this.行程) this.行程.靜音++; ev.push({ t: '送', 指令: 'BTreqMUTE:1' }); }
        else if (this.我靜音 && 靜.some(s => !s.因)) { this.我靜音 = false; this.上次指令 = now; ev.push({ t: '送', 指令: 'BTreqMUTE:0' }); }
      }
    }
    return ev;
  }
  // 網頁要停了（切走、斷線）：把我靜的先放開，不然新的訊號 R8 也不會叫
  放手(now) { if (!this.靜是我的) return null; this.我靜音 = false; this.上次指令 = now; return 'BTreqMUTE:0'; }
  按靜音(now) {
    const 靜 = this.訊號.some(s => s.mute === 2);
    this.上次指令 = now; this.我靜音 = this.靜是我的 = false; this.手動靜音 = true; // 你按的最大：這一輪不再自動改
    return 靜 ? 'BTreqMUTE:0' : 'BTreqMUTE:1';
  }
  主訊號() { const 序 = { 雷射: 4, Ka: 3, MRCD: 2, MRCT: 2, Gatso: 2 }; return this.訊號.filter(s => !s.沒了).sort((a, b) => !!a.因 - !!b.因 || (序[b.band] || 0) - (序[a.band] || 0) || b.bars - a.bars || b.raw - a.raw); }
  記唸(s, 果) { if (!s) return; s.語 = 好語(s.語, 果); if (s.錄) { s.錄.語 = 好語(s.錄.語, 果); this.改過 = true; } } // 訊號常比語音先結束，紀錄已經寫好的要補上去
  結束(s, now) {
    const p = s.峰點, 型 = this.型(s, true);
    this.紀錄.unshift({ 時: s.起, 秒: Math.max(1, Math.round((s.在 - s.起) / 1000)), band: s.band, mhz: s.mhz, 槍: s.槍, 峰: s.峰, dir: s.起方向, 速: s.峰速 == null ? null : Math.round(s.峰速), 因: s.曾因 || 靜音名稱[s.mute] || '', lat: p?.lat ?? null, lng: p?.lng ?? null, ...(s.走 > 1500 && { 走: Math.round(s.走) }), ...(型 && { 型 }), ...(s.語 && { 語: s.語 }), ...(s.起點 && this.近固定(p) && { 始: [六(s.起點.lat), 六(s.起點.lng), s.首] }) });
    { const 新 = this.紀錄[0], i = this.紀錄.findIndex((r, i) => i > 0 && i < 9 && 可併(r, 新)); if (i > 0) { const 舊 = this.紀錄.splice(i, 1)[0]; this.紀錄[0] = 併(舊, 新); const 格 = ['Ka', 'K', 'X'].includes(s.band) ? s.band : '其他'; if (this.行程 && 舊.時 >= this.行程.起 && this.行程[格] > 1) this.行程[格]--; } } // 這趟的次數也算一個
    s.錄 = this.紀錄[0];
    if (this.紀錄.length > 紀錄上限) this.紀錄.length = 紀錄上限;
    this.改過 = true;
    if (s.band !== 'K' || this.近固定(p) || this.近移動(p) || this.在不靜路(p) || this.對桿(s, p) || this.頻率.some(f => f.類 === '測速' && f.band === s.band && Math.abs(f.mhz - s.mhz) <= f.誤差) || !p || !s.mhz || s.走 > 800 || s.太強 || !(this.speed > 10 || s.走 > 30)) return null; // 走太遠＝跟著車跑，不是固定誤報
    const k = this.鎖點.find(k => k.band === s.band && Math.abs(k.mhz - s.mhz) <= 5 && 距離(k, p) < 200);
    const 日 = new Date(now).toDateString(), 遠 = Math.min(600, Math.max(200, Math.max(...[s.起點, s.末點].map(q => q ? 距離(q, p) : 0)) + 80)); // 從開始響到結束都要蓋到
    if (!k) { // 只響過一次、兩個月沒再響的順便清掉
      this.鎖點 = this.鎖點.filter(x => x.鎖 || x.手動 || x.別學 || now - x.時 < 60 * 864e5); { const 學中 = this.鎖點.filter(x => !x.鎖 && !x.手動 && !x.別學); if (學中.length >= 1500) { const 舊 = 學中.reduce((a, b) => b.時 < a.時 ? b : a); this.鎖點 = this.鎖點.filter(x => x !== 舊); } } // 手機存不了無限多
      this.鎖點.push({ id: now + '-' + s.mhz, band: s.band, mhz: s.mhz, lat: p.lat, lng: p.lng, 次: 1, 鎖: false, 時: now, 日: [日], 峰: s.峰, 遠, _近: { 有: true } }); return null; // 這一趟就是響過的，開走時別當成沒響扣掉
    }
    if (k.手動 || k.別學) return null;
    k._近 = { 有: true }; k.日 ??= [new Date(k.時).toDateString()]; k.空 = 0; k.峰 = Math.max(k.峰 ?? 0, s.峰); k.遠 = Math.max(k.遠 ?? 0, 遠);
    if (now - k.時 > 3600e3) { // 一小時內重複經過只算一次
      k.次++; k.時 = now; if (!k.日.includes(日) && k.日.length < 學會天) k.日.push(日);
      const n = Math.min(k.次, 5); k.lat += (p.lat - k.lat) / n; k.lng += (p.lng - k.lng) / n; k.mhz = Math.round(k.mhz + (s.mhz - k.mhz) / n); // 位置和頻率取平均，越學越準
      if (!k.鎖 && k.次 >= 學會次 && k.日.length >= 學會天) { k.鎖 = true; return k; } // 同一天內響幾次都不算數，可能是當天擺攤的警察
    }
    return null;
  }
  手動鎖(s, now) { // 回傳 {鎖:true/false, 指令}
    const mhz = s.mhz + (s.band === 'MRCD' ? 5000 : 0), k = this.找鎖點(s);
    this.改過 = true;
    if (k && !k.手動) { k.鎖 = false; k.別學 = true; } // 自動學的被你解除：記住，以後不再學這裡
    else if (k) this.鎖點 = this.鎖點.filter(x => x !== k);
    if (k) { return { 鎖: false, 指令: `BTreqMMEM:0,${mhz}` }; }
    if (!this.pos || s.雷射 || !s.mhz) return null;
    this.鎖點 = this.鎖點.filter(x => x !== this.找鎖點(s, true));
    this.鎖點.push({ id: now + '-' + s.mhz, band: s.band, mhz: s.mhz, lat: this.pos.lat, lng: this.pos.lng, 次: 1, 鎖: true, 手動: true, 時: now });
    return { 鎖: true, 指令: `BTreqMMEM:1,${mhz}` };
  }
  語音級(s) { return s.雷射 ? 3 : this.分類(s)?.類 === '測速' ? (s.bars >= 6 ? 1.8 : 1.5) : 1; } // 見 語音隊.js
  要閃(s) { // K 頻常是旁邊的車或自動門：疑似測速或很強才閃紅
    return !!s && !s.因 && s.mute === 1 && !!(s.雷射 || s.band === 'Ka' || (s.band === 'K' && (s.bars >= 6 || this.型(s) === '升' || this.分類(s)?.類 === '測速')));
  }
  台詞(e) {
    const o = this.偏好;
    if (e.t === '解除') return o.說解除 ? '警報解除' : '';
    if (e.t === '地點') {
      if (!o.說地點) return '';
      const g = e.g, 尺 = Math.round(e.d / 50) * 50 || 50, 超 = !e.對向 && o.桿超 && g.類 === '固定' && g.名 !== '區間測速' && this.桿超速(g.速限, g), 限 = g.速限 ? `，速限 ${g.速限}${g.慢 ? `，慢車道 ${g.慢}` : ''}` : '';
      // 剩不到 12 秒就到了：唸短的，不然還沒唸完就到桿子（2027-01-02 用戶）
      if (this.speed > 30 && e.d / (this.speed / 3.6) < 12) return `${尺} 公尺，${e.對向 ? '反方向' : ''}${this.全名(g, false).replace('照相', '')}${限}${超 ? '，你超速了' : ''}`;
      return `前方 ${尺} 公尺，${e.對向 ? '反方向' : ''}${this.全名(g)}${限}${超 ? `，現在 ${Math.round(this.speed)}` : ''}`;
    }
    if (e.t === '桿超') return o.說地點 && this.追.includes(e.追) && this.桿超速(e.速限, e.g) ? `超速了，現在 ${Math.round(this.speed)}，速限 ${e.速限}` : ''; // 輪到唸時已經開過去或降下來就不唸
    if (e.t === '路段') return o.說地點 ? (e.類 === '噪音' ? '這段路常抓噪音車' : '這段路常有移動測速') : '';
    if (e.t === '桿過') return o.說地點 && !e.接 ? '已通過' : ''; // 接著就要講下一支的，直接講下一支
    if (e.t === '桿近') return '';
    if (e.z) return !o.說地點 ? '' : e.t === '區入' ? `區間測速開始${e.z.速限 ? `，速限 ${e.z.速限}` : ''}` : e.t === '區超' ? `區間平均 ${e.均}，超過速限 ${e.z.速限}，請放慢` : `區間測速結束，平均 ${e.均}`;
    const s = e.s; if (!s) return '';
    if ((s.band === 'Ka' && !o.語音Ka) || (s.band === 'K' && !o.語音K) || (s.band === 'X' && !o.語音X)) return '';
    const 詞 = s.雷射 ? o.詞雷射 : s.band === 'Ka' ? (Math.abs(s.mhz - 33800) < 150 ? o.詞338 : Math.abs(s.mhz - 34700) < 200 ? o.詞347 : Math.abs(s.mhz - 35500) < 150 ? o.詞355 : o.詞Ka) : s.band === 'K' ? o.詞K : s.band === 'X' ? o.詞X : `${s.band} 照相雷達`;
    if (e.t === '變強') return `注意，${詞}變強`;
    const K數 = s.band === 'K' && o.說K數 && s.mhz; // 24.137 唸「二四點一三七」，跟車友頻率表同樣三位
    const p = [(o.說方向 && 方向名稱[s.dir] || '') + 詞 + (K數 ? ' ' + (s.mhz / 1000).toFixed(3).replace(/./g, c => c === '.' ? '點' : '零一二三四五六七八九'[c]) : '')];
    const 判 = this.判斷(s), 分 = o.說分類 && this.分類(s); if (分?.桿) p.push('固定測速桿'); else if (o.說分類 && ['像自動門', '像旁邊的車'].includes(判?.名)) p.push(判.名); else if (分?.類 === '干擾') p.push('疑似干擾'); // 疑似測速不唸：幾乎每個都是，唸了沒意義（2027-01-02 用戶）
    if (o.說頻率 && s.mhz && !K數) p.push((s.mhz / 1000).toFixed(2));
    if (o.說強度 && !s.雷射) p.push(s.bars >= 6 ? '很強' : s.bars >= 3 ? '中等' : '微弱');
    const n = this.訊號.filter(x => !x.沒了).length;
    if (o.說多個 && n > 1) p.push(`共 ${n} 個訊號`);
    return p.join('，');
  }
}
// 地圖上的車推算到「幾秒後」的位置（只給畫面用，警報、提醒一律用真的定位）。速＝公尺/秒、減＝煞車（負的公尺/秒²，不算加速）、轉＝每秒轉幾度
export function 推位([lng, lat], 向, 速, 減, 轉, 秒) {
  const 步 = 10, dt = 秒 / 步, 緯 = 1 / 111195, 經 = 緯 / Math.cos(lat * Math.PI / 180);
  for (let i = 0; i < 步; i++) { const t = (i + .5) * dt, d = Math.max(0, 速 + 減 * t) * dt, a = (向 + 轉 * Math.min(t, 1.2)) * Math.PI / 180; lng += Math.sin(a) * d * 經; lat += Math.cos(a) * d * 緯; } // 轉彎只推 1.2 秒，不然定位斷掉會在原地繞圈
  return [lng, lat];
}
