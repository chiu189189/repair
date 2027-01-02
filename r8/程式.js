import { 頻率表 } from './頻率表.js';
import { 引擎, 寬, 預設, 解警報, 解狀態, 讀設定, 設定指令, 還原順序, 方向名稱, 靜音名稱, 距離, 方位角, 角差, 紀錄上限, 學會次, 學會天, 縮紀錄, 展紀錄, 合紀錄 } from './核心.js';
import { 設定表 } from './設定表.js';
import { 藍牙, 示範 } from './連線.js';
import { 測速點, 測速點日期 } from './測速點.js';
import { 執法點 } from './執法點.js';
import { 圖標, 載圖 } from './點圖.js';
import { 車友桿, 車友黑箱, 車友干擾, 車友干段 } from './車友點.js';
import { 區間表 } from './區間表.js';
import { 不靜區 } from './不靜區.js';
import { 噪音點, 噪音路 } from './噪音點.js';
import { 測速路 } from './測速路.js';
import { 來路, 層 } from './來路.js';
import { 語音隊 } from './語音隊.js';
import { 雲備份, 找鑰 } from './雲備份.js';
import { 通行證, 找碼, 擋因 } from './通行.js';
const 網頁版 = '1/2-64'; // 每次上線都要改，版本.json 也要一樣（測試.mjs 會檢查）

const $ = s => document.querySelector(s), 頁 = $('#頁'), 框 = $('#框');
const 安 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const 備份項 = ['偏好', '鎖點', '地點', '紀錄', '頻率', '原始設定', '原始設定R4']; let 雲 = null;
const 存 = { 讀(k, d) { try { return JSON.parse(localStorage.getItem('r8.' + k)) ?? d; } catch { return d; } }, 寫(k, v) { try { const 文 = JSON.stringify(v); if (備份項.includes(k) && 文 !== localStorage.getItem('r8.' + k)) 雲?.髒(); localStorage.setItem('r8.' + k, 文); } catch { 說('手機空間不足，沒有存到'); } } };
雲 = new 雲備份({ 讀: 存.讀, 寫: 存.寫, 包: () => 打包(), 變: () => { if (在 === '地點') 更新雲卡(); } });
const 通 = new 通行證({ 讀: 存.讀, 寫: 存.寫, 機: 雲.機, 有鑰: () => 雲.鑰 });
const E = new 引擎({ 偏好: 存.讀('偏好', {}), 鎖點: 存.讀('鎖點', []), 地點: 存.讀('地點', []), 紀錄: 合紀錄(展紀錄(存.讀('紀錄', []))), 固定點: 測速點, 執法點, 車友: { 桿: 車友桿, 黑箱: 車友黑箱 }, 頻率: 存.讀('頻率', []), 頻率表: 頻率表.concat(車友干擾.filter(m => !頻率表.some(f => Math.abs(f[0] - m) <= f[3])).map(m => [m, 0, 1, .5]), 車友干段.map(([a, b]) => [(a + b) / 2, 0, 1, (b - a) / 2 + .5])), 區間表, 不靜區, 噪音點, 噪音路, 測速路, 來路, 層 });
const 新預設 = { 2: ['Ka秒開'], 3: ['K秒開', '跟車'], 4: ['語音Ka'], 5: ['學習K'] }; // 每一版改過預設的項目（5 是改成打開，在下面）；還原舊備份時不拿舊的值
{ // 台灣測速多在 K 頻：舊存檔的自動靜音跟著關一次，以前自動學的 K 誤報也清掉（手動鎖的留著）
  const 版 = 存.讀('偏好版', 1);
  if (版 < 4) {
    if (存.讀('偏好', null)) { for (const v in 新預設) if (版 < v) for (const k of 新預設[v]) E.偏好[k] = false; 存.寫('偏好', E.偏好); }
    const 留 = 版 < 3 ? E.鎖點.filter(k => k.手動 || k.band !== 'K') : E.鎖點; if (留.length < E.鎖點.length) { E.鎖點 = 留; 存.寫('鎖點', 留); } 存.寫('偏好版', 4); // 4：Ka 台灣幾乎沒在用，預設不唸，畫面照樣顯示
  }
}
if (存.讀('偏好版', 1) < 5) { if (存.讀('偏好', null)) { E.偏好.學習K = true; 存.寫('偏好', E.偏好); } 存.寫('偏好版', 5); } // 5：用戶 2027-01-02 要機器自己判斷自動門並靜音，判斷錯了自己解開
let 連 = null, 況 = '未連線', 版本 = '', blob = null, 狀 = null, 在 = '警報', 搜 = '', 開著 = new Set(), GPS = null;
let 訊計; const 說 = t => { $('#訊息').innerHTML = `<span>${安(t)}</span>`; clearTimeout(訊計); 訊計 = setTimeout(() => $('#訊息').innerHTML = '', 3200); };
// 機型：連上才知道，記住給下次畫面用；沒連過的手機寫 Uniden（連接鈕一律寫 Uniden，用戶 2027-01-02）。R4 的設定跟 R8 分開備份，還原才不會寫錯機器
const 機名 = () => 連?.示範 ? 'R8' : 連?.型號 || 存.讀('型號', null) || (存.讀('原始設定', null) ? 'R8' : 'Uniden'), 是R4 = () => /^R4w?$/.test(機名()), 原鍵 = () => 是R4() ? '原始設定R4' : '原始設定';
const 已連 = () => 況 === '已連線' || 況 === '示範模式';
E.行程 = 存.讀('行程', null); E.靜是我的 = Date.now() - 存.讀('我靜', 0) < 600e3; // 網頁被關掉前剛靜音過：重開後要接著管，不能當成是你按的
const 存偏好 = () => 存.寫('偏好', E.偏好);
const 存資料 = () => { E.改過 = false; 存.寫('地點', E.地點.map(({ _響, ...k }) => k)); if (連?.示範) return; /* 示範的假資料不留 */ 存.寫('頻率', E.頻率); 存.寫('鎖點', E.鎖點.map(({ _近, ...k }) => k)); 存.寫('紀錄', 縮紀錄(E.紀錄)); 存.寫('行程', E.行程); };
const 收假 = () => { E.頻率 = 存.讀('頻率', []); E.鎖點 = 存.讀('鎖點', []); E.紀錄 = 展紀錄(存.讀('紀錄', [])); E.行程 = 存.讀('行程', null); E.改過 = false; }; // 示範結束，換回真的資料

// ---- 連線與資料 ----
const 解文 = b => new TextDecoder().decode(b);
// R8 只有偵測有變化才送警報，但狀態每 1～2 秒一次（沒送會自己去讀）；全部都停了才算中斷
let 心跳 = 0, 中斷 = false, 上拍 = Date.now();
const 中斷秒 = 8;
// 切到別的 App 或鎖屏時網頁會整個停住，這段不會提醒：回來要講停了多久
// 網頁被 iPhone 整個關掉就沒機會講，所以連著時一直記時間；下次打開看到沒收好，就是中途被關掉
let 斷於 = 存.讀('連著', 0), 上記 = 0; if (Date.now() - 斷於 > 2 * 3600e3) 斷於 = 0;
let 上活 = Date.now(), 上連 = false, 離積 = 0, 離 = null;
const 多久 = ms => ms < 60e3 ? `${Math.round(ms / 1000)} 秒` : ms < 3600e3 ? `${Math.round(ms / 60e3)} 分鐘` : `${(ms / 3600e3).toFixed(1)} 小時`;
function 還活著() { const now = Date.now(), 隔 = now - 上活; 上活 = now; if (隔 > 5000 && 上連) { 離積 += 隔; E.漏聽(); } 報離(); }
function 報離() {
  if (!離積 || document.hidden) return; const 久 = 離積; 離積 = 0; 離 = { 久, 到: Date.now() + 10e3 };
  if (E.行程) { E.行程.停 = (E.行程.停 || 0) + 久; E.改過 = true; }
  try { 音?.resume(); } catch {} if (久 < 30 * 60e3) 唸(`剛剛停了${多久(久)}，那段沒有提醒`, 3);
}
document.addEventListener('visibilitychange', () => {
  E.停手 = document.hidden; if (!document.hidden) return 還活著(); { const 令 = 已連() && E.放手(Date.now()); if (令) 送(令); } if (E.改過) 存資料(); 雲.傳(true);
  if (已連() && !連?.示範 && E.speed > 5) 唸('離開畫面，語音提醒會暫停', 3); // 開車中切走才講
});
function 看心跳() {
  還活著(); 上連 = 已連() && !連?.示範; if (上連 && Date.now() - 上記 > 5000) { 上記 = Date.now(); 存.寫('連著', 上記); }
  const now = Date.now(); if (now - 上拍 > 3000) 心跳 = 回時 = now; 上拍 = now; // 剛從背景回來，先給它時間
  if (!已連()) { 中斷 = false; return; }
  const 停 = now - 心跳;
  if (停 > 中斷秒 * 1000 && !中斷) { 中斷 = true; 狀 = null; E.更新([], now); 唸(`注意，${機名()} 資料中斷`, 3); }
  if (中斷 && 停 > 中斷秒 * 2000) 連.重來?.();
}
function 收(種, b) {
  還活著();
  心跳 = Date.now(); if (中斷) { 中斷 = false; if (E.偏好.說連線) 唸(`${機名()} 資料恢復`); }
  if (種 === '警報') 事件(E.更新(解警報(解文(b), 是R4()), Date.now()));
  else if (種 === '狀態') { const s = 解狀態(解文(b)); if (s) { 狀 = s; 車速來源(); } }
  else if (種 === '設定') {
    if (b.length < 200) return; // 沒收完整就不用
    const 前 = blob; blob = b; 等設定.forEach(f => f()); 等設定.clear();
    if (!連?.示範 && !存.讀(原鍵(), null)) 存.寫(原鍵(), { 時: Date.now(), b: [...b] });
    if (在 === '設定' && (!前 || 前.some((x, i) => x !== b[i]))) 更新設定頁();
  } else if (種 === '回覆') {
    const t = 解文(b).replace(/\0/g, '').trim(), m = t.match(/(?:RDrptMMEM|BTdnSDEND):(\d)=(\d)/);
    if (m) 說(m[2] === '1' ? (m[1] === '1' ? `${機名()} 已記住這個誤報地點` : `${機名()} 已刪除這個地點`) : `${機名()} 沒有接受，通常是它的 GPS 還沒定位`);
  }
  if (在 === '警報') 畫警報();
}
const 等設定 = new Set();
function 狀況(s, v) {
  const 前 = 已連(); 況 = s; if (v !== undefined) 版本 = v;
  if (s === '已連線' && 連?.型號 && 連.型號 !== 存.讀('型號', null)) 存.寫('型號', 連.型號);
  if (已連() && !前) { 心跳 = Date.now(); E.開始行程(Date.now()); if (斷於 && !連?.示範) { E.行程.停 = (E.行程.停 || 0) + Date.now() - 斷於; 斷於 = 0; E.改過 = true; } if (E.偏好.說連線) 唸(`${機名()} 已連線`); }
  if (!已連() && 前) { 中斷 = false; E.speed = null; /* 斷線或示範結束，舊車速不能留在畫面上 */ 事件(E.更新([], Date.now())); if (E.偏好.說連線) 唸(`${機名()} 已斷線`); 狀 = null; if (!連?.示範) { 存.寫('連著', 0); 存資料(); 雲.傳(true); } }
  if (s === '未連線') 可睡();
  畫();
}
async function 開始(C) {
  解鎖聲音(); 開GPS();
  if (E.改過) 存資料(); 連?.斷(); blob = null;
  if (連?.示範) 收假(); if (C === 示範) E.行程 = null;
  連 = new C(收, 狀況); 醒著(); // 換連線時上面的 斷() 會放掉，再拿一次
  try { await 連.選(); } catch (e) {
    console.log('連線失敗', e); const 錯 = 連.錯, 取消 = !錯 || !連.要連; 連.斷();
    if (!取消) 問(`藍牙有找到 ${機名()}，但讀不到資料`, `<p>請截圖這個畫面給 Claude：</p><p style="color:var(--黃);overflow-wrap:anywhere">${安(錯)}</p><p class="小">可以先試：iPhone「設定 → 藍牙」把 ${機名()} 忘記，${機名()} 再進一次 BT Pairing，重新連。</p>`, [['知道了', '主', '']]);
    else if (e.name !== 'NotFoundError' && !連.示範 && 連.dev === undefined) 說(`沒有選到 ${機名()}。請確認 ${機名()} 在「BT Pairing」、其他 APP 都關掉`);
  }
}
const 送 = s => 連 && 已連() ? 連.送(s).catch(e => { console.log('送不出去', s, e); 說('指令沒送出去，請再按一次'); }) : 說(`還沒連上 ${機名()}`);
let 寫中 = Promise.resolve();
const 寫設定 = (d, v) => 寫中 = 寫中.catch(() => {}).then(async () => { // 寫完一定讀回來比對，才算成功
  const 到 = () => new Promise(r => { 等設定.add(r); setTimeout(r, 1500); });
  const p = 到(); await 送(設定指令(d, v)); if (d.act) return true;
  await p; if (!blob || 讀設定(blob, d) !== v) { const q = 到(); await 連?.讀設定().catch(() => {}); await q; }
  return !!blob && 讀設定(blob, d) === v;
});

// ---- 位置 ----
function 車速來源() {
  const 機 = 狀?.定位 ? (blob?.[68] === 1 ? 狀.speed : 狀.speed * 1.609) : null;
  const 新 = GPS && Date.now() - GPS.時 < 6000 ? GPS : null;
  const 速 = 新?.速 ?? 機;
  E.在聽 = 已連() && !中斷;
  事件(E.移動(新?.p ?? null, 速, 新?.向 ?? null, Date.now()));
}
let 已開GPS = false, 表 = null, 我 = null, 拒 = false; // 我＝地圖上的藍點，位置不太準也先畫出來
function 開GPS() {
  if (已開GPS || !navigator.geolocation) return; 已開GPS = true;
  表 = navigator.geolocation.watchPosition(x => {
    const c = x.coords; 拒 = false; 我 = { lat: c.latitude, lng: c.longitude, 準: c.accuracy, 時: Date.now() }; 標我();
    景走(); if (c.accuracy > 100) return;
    GPS = { p: { lat: c.latitude, lng: c.longitude }, 速: c.speed != null && c.speed >= 0 ? c.speed * 3.6 : null, 向: c.heading != null && c.heading >= 0 && c.speed > 2 ? c.heading : null, 高: c.altitude, 準: c.accuracy, 時: Date.now() };
    景走(); if (連) 車速來源(); // 只是看地圖、沒連 R8 時不唸提醒
  }, e => { 已開GPS = e.code !== 1 && 已開GPS; console.log('定位', e.message); if (e.code === 1) { 拒 = true; 說('沒開定位：地圖找不到你，也不能記誤報地點'); } }, { enableHighAccuracy: true, maximumAge: 1000 });
}
// 定位停了，固定測速和區間就不會提醒：要講。停車時手機本來就比較少更新，要車在動才算
let 回時 = Date.now(), 定位唸過 = false;
function 定位停() { // 停了幾秒；沒停回 0
  if (!GPS || !(GPS.速 > 5 || E.speed > 10)) return 0;
  const 久 = (Date.now() - Math.max(GPS.時, 回時)) / 1000; return 久 > 8 ? 久 : 0;
}
function 看定位() {
  const 久 = 已連() && !連?.示範 ? 定位停() : 0;
  if (!久) 定位唸過 = false; else if (久 > 20 && (GPS.速 > 20 || E.speed > 20) && !定位唸過) { 定位唸過 = true; if (E.偏好.固定) 唸('手機定位中斷，固定測速暫停提醒', 2); }
}
function 關GPS() { if (表 != null) navigator.geolocation.clearWatch(表); 表 = null; 已開GPS = false; }
let 亮鎖 = null, 亮 = '';
async function 醒著() { // 螢幕一暗網頁就停，所以兩種方法都用；Bluefy 的 false＝不准變暗
  let 好 = false; 
  try { if (navigator.wakeLock && (!亮鎖 || 亮鎖.released)) 亮鎖 = await navigator.wakeLock.request('screen'); 好 = !!亮鎖 && !亮鎖.released; } catch (e) { console.log('螢幕常亮', e); }
  try { const f = navigator.bluetooth?.setScreenDimEnabled; if (f) { f.call(navigator.bluetooth, false); 好 = true; } } catch (e) { console.log('螢幕常亮（Bluefy）', e); }
  亮 = 好 ? '螢幕會保持亮著' : '螢幕可能會變暗：請把 iPhone 自動鎖定改成「永不」';
}
function 可睡() { try { 亮鎖?.release(); } catch {} 亮鎖 = null; 亮 = ''; try { navigator.bluetooth?.setScreenDimEnabled?.(true); } catch {} }
setInterval(() => { if (已連() && !document.hidden && navigator.wakeLock && (!亮鎖 || 亮鎖.released)) 醒著(); }, 15000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && 已連()) 醒著(); });

// ---- 聲音 ----
let 音;
function 解鎖聲音() { try { 音 ??= new (window.AudioContext || window.webkitAudioContext)(); 音.resume(); speechSynthesis.speak(new SpeechSynthesisUtterance('')); } catch {} }
const 隊 = new 語音隊((t, 完) => {
  const u = new SpeechSynthesisUtterance(t); u.lang = 'zh-TW'; u.volume = E.偏好.語音量 / 100; u.rate = E.偏好.語速 / 100;
  const v = speechSynthesis.getVoices().find(v => /zh[-_]TW/i.test(v.lang)); if (v) u.voice = v;
  let 好 = false, 起 = false; const 結 = 果 => { if (好) return; 好 = true; clearTimeout(表); clearTimeout(早); if (果 === '啞' && 正唸 === u) speechSynthesis.cancel(); 完(果); }; // 卡住的要先清掉，補唸才出得來；已經換下一句了就不能清，會切到新的
  const 早 = setTimeout(() => { if (起) return; if (speechSynthesis.speaking) 起 = !會報; else 結('啞'); }, 2500); // 2.5 秒還沒開始唸＝沒聲音
  const 表 = setTimeout(() => 結(起 ? '猜' : '啞'), Math.max(3000, (t.length * 300 + 1500) / u.rate)); // iPhone 偶爾不回報「唸完了」，不能讓後面的一直等
  u.onstart = () => { 起 = 會報 = true; }; u.onend = () => 結('完'); u.onerror = () => 結('啞'); 正唸 = u; speechSynthesis.speak(u); // 我們自己切斷的，語音隊 不會理
}, () => speechSynthesis.cancel(), (x, 果) => { if (果 === '啞') 啞 = true; else if (果 === '完' || 果 === '猜') 啞 = false; E.記唸(x.源, 果); });
let 啞 = false, 會報 = false; // 啞：補唸也沒聲音，警報頁要講，下次唸得出來就收掉。會報：這支手機會回報「開始唸」
let 正唸; // 留著，不然瀏覽器可能提早回收、收不到唸完
function 唸(t, 級 = 0, 源 = null) { if (t && E.偏好.語音 && window.speechSynthesis) 隊.加(t, 級, Date.now(), 源); }
let 上嗶 = 0;
function 嗶() {
  const s = E.主訊號()[0]; if (!E.偏好.提示音 || !音 || !s || s.因 || s.mute !== 1) return;
  const 隔 = s.雷射 ? 90 : 900 - s.bars * 100; if (Date.now() - 上嗶 < 隔) return; 上嗶 = Date.now();
  const o = 音.createOscillator(), g = 音.createGain(), t = 音.currentTime;
  o.frequency.value = s.雷射 ? 1900 : s.band === 'Ka' ? 1450 : s.band === 'K' ? 1000 : 720;
  g.gain.setValueAtTime(.25 * E.偏好.語音量 / 100, t); g.gain.exponentialRampToValueAtTime(.001, t + .08); o.connect(g).connect(音.destination); o.start(t); o.stop(t + .09);
}
setInterval(嗶, 45);
function 叮() { // 快到測速桿：兩聲，跟雷達的嗶聲不一樣
  if (!音 || !E.偏好.語音 || !E.偏好.說地點) return; window.叮次 = (window.叮次 || 0) + 1;
  for (const [i, f] of [[0, 880], [.22, 1175]]) { const o = 音.createOscillator(), g = 音.createGain(), t = 音.currentTime + .05 + i; o.frequency.value = f; g.gain.setValueAtTime(.3 * E.偏好.語音量 / 100, t); g.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(g).connect(音.destination); o.start(t); o.stop(t + .21); }
}
let 超過 = false, 提示 = null, 提示們 = [];
const 十 = g => Math.round(距離(E.pos, g) / 10) * 10;
// 測速點提示條：左邊名稱、下面一行速限和補充，右邊放大的距離（2027-01-02 用戶要求重排，字不能斷在中間）
const 點條 = (名, 副, 遠, 單 = '公尺', 紅 = false) => `<div class="橫 點 ${紅 ? '' : '藍'}"><div><div class="名">${安(名)}</div>${(t => t ? `<div class="副">${t}</div>` : '')(副.filter(Boolean).join('，').replace(/((?:^速限|^限速|慢車道) )(\d+)/g, '$1<b class="限">$2</b>'))}</div><div class="遠"><b>${遠}</b> ${單}</div></div>`;
const 目標 = () => (E.pos && E.追.filter(t => !t.過頭).sort((a, b) => 距離(E.pos, a.g) - 距離(E.pos, b.g))[0]?.g) ?? 提示?.g ?? null; // 正在提醒哪個點：地圖要看得到它
// 唸過、還沒開過去的都留著（停紅燈也不消失），先顯示測速的；同樣是測速就顯示最近的那個
function 選提示() {
  if (!E.pos) return 提示們.at(-1) ?? null;
  提示們 = 提示們.filter(x => { const d = 距離(E.pos, x.g); return Date.now() < x.到 && !(d > 100 && E.離路(x.g, E.pos, Date.now()) > 8000) && d < Math.max(2000, E.偏好.固定距) + 300 && !(d > 60 && E.course != null && 角差(E.course, 方位角(E.pos, x.g)) > 90); });
  const 級 = x => x.g.類 === '噪音' ? 2 : x.g.類 && x.g.類 !== '固定' && x.g.類 !== '移動' ? 1 : 0;
  return [...提示們].sort((a, b) => 級(a) - 級(b) || 距離(E.pos, a.g) - 距離(E.pos, b.g))[0] ?? null;
}
function 事件(ev) {
  for (const e of ev) {
    if (e.t === '送') { 送(e.指令); if (/MUTE:1/.test(e.指令) && !連?.示範) 存.寫('我靜', Date.now()); }
    else if (e.t === '學會') { if (E.偏好.學習K) 說(`${(e.k.mhz / 1000).toFixed(3)} 像自動門，以後不叫`); }
    else if (e.t === '解開') { if (E.偏好.學習K) 說(`${(e.k.mhz / 1000).toFixed(3)} 不像自動門，已解開`); }
    else if (e.t === '地點') E.台詞(e) && 唸(() => { // 被切斷補唸時，距離重算；已經開過去就不唸
      const d = E.pos ? 距離(E.pos, e.g) : e.d; return d > 60 && E.pos && E.course != null && 角差(E.course, 方位角(E.pos, e.g)) > 90 ? '' : E.台詞({ ...e, d });
    }, e.g.類 === '紅燈' || e.g.類 === '科技' || e.g.類 === '違停' || e.g.類 === '噪音' ? .9 : 2); // 不是測速的，讓警報和測速先講
    else if (e.t === '路段') 唸(E.台詞(e), .9);
    else if (e.t === '桿近') 叮();
    else if (e.t === '桿超') 唸(() => E.台詞(e), 2.5); // 比一般測速提醒先唸
    else if (e.t === '桿過') 唸(() => Date.now() - e.時 > 6000 ? '' : E.台詞(e), 0); // 排隊排太久就不講了
    else if (e.s) { const t = E.台詞(e), 級 = E.語音級(e.s); if (e.t !== '解除' && !(t && E.偏好.語音)) E.記唸(e.s, '免'); 唸(t && (級 > 1 ? t : () => e.s.沒了 ? '' : t), 級, e.s); } // 普通訊號輪到時已經沒了就不唸
    else 唸(E.台詞(e), e.t === '區超' ? 2.5 : e.z ? 2 : 0); // 超速的先講
    if (e.t === '地點') { 提示們 = 提示們.filter(x => x.g !== e.g); 提示們.push({ 對向: e.對向, g: e.g, 到: Date.now() + 300000 }); 提示 = 選提示(); }
  }
  const o = E.偏好; if (o.超速開 && E.speed != null) { if (E.speed > o.超速 && !超過) { 超過 = true; 唸('超速了'); } else if (E.speed < o.超速 - 3) 超過 = false; } else 超過 = false;
}
setInterval(() => { 看心跳(); 看定位(); if (已連()) { const ev = E.更新(null, Date.now()); if (!中斷) 事件(ev); } if (E.改過) 存資料(); if (在 === '警報') 畫警報(); }, 500);

// ---- 共用 ----
const 箭 = (d, c = '') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${d === 'S' ? '<path d="M1 12 7 5v4h10V5l6 7-6 7v-4H7v4z"/>' : d ? `<path d="M12 1 22 12h-6v11H8V12H2z"${d === 'R' ? ' transform="rotate(180 12 12)"' : ''}/>` : '<circle cx="12" cy="12" r="7"/>'}</svg>`;
const 靜名 = s => s.mute !== 6 ? 靜音名稱[s.mute] : `${機名()} 低速靜音${(v => v ? `（低於 ${v} ${blob[68] === 1 ? '公里' : '英里'}）` : '')(blob && 讀設定(blob, 設定表.find(d => d.w === 87)))}`; // 6 是 R8 機器自己的設定，不是網頁
const 類 = s => s.因 || s.mute > 1 ? '靜了' : ['Ka', 'K', 'X', '雷射'].includes(s.band) ? s.band : '他';
const 赫 = s => s.雷射 ? s.槍 : s.mhz ? (s.mhz / 1000).toFixed(3) + ' GHz' : '';
const 頻名 = s => s.雷射 ? '雷射' : s.band + (s.pop ? ' POP' : '');
const 公 = () => E.偏好.公制, 速字 = v => v == null ? '--' : Math.round(公() ? v : v / 1.609), 程 = m => 公() ? (m / 1000).toFixed(1) + ' 公里' : (m / 1609).toFixed(1) + ' 英里';
const 方位中 = { N: '北', NE: '東北', E: '東', SE: '東南', S: '南', SW: '西南', W: '西', NW: '西北' };
const 八方 = d => ['北', '東北', '東', '東南', '南', '西南', '西', '西北'][Math.round(d / 45) % 8];
function 問(題, 內, 鈕) { // 鈕: [文字, 類, 值]
  return new Promise(r => {
    框.innerHTML = `<form method="dialog"><h3>${題}</h3>${內}<div class="${鈕.length > 2 ? '直' : '排'}" style="margin-top:16px">${鈕.map(([t, c, v]) => `<button class="鈕 ${c}" value="${v}">${t}</button>`).join('')}</div></form>`;
    框.returnValue = ''; 框.onclose = () => r(框.returnValue); 框.showModal();
  });
}

// ---- 警報頁 ----
function 畫警報() {
  const L = E.主訊號(), s = L[0], n = L.length, 過 = E.過去威脅(), o = E.偏好;
  const 圖版 = o.地圖, 靜 = !中斷 && L.some(x => x.mute === 2), 高 = GPS?.高 != null ? GPS.高 : 狀?.alt != null ? (blob?.[68] === 1 ? 狀.alt : 狀.alt * .3048) : null;
  const 向 = 狀?.heading ? 方位中[狀.heading] : GPS?.向 != null ? 八方(GPS.向) : '--';
  const 舊 = 頁.querySelector('.警'); if (舊 && 舊.classList.contains('圖警') !== 圖版) 舊.remove();
  if (圖版 && !頁.querySelector('.警')) 頁.innerHTML = '<div class="警 圖警"><div class="頂"></div><div class="條"><div class="主區"></div><div class="次"></div></div><div class="橫們"></div><div class="空"></div><div class="底"><div class="頭"></div><div class="速"></div><div class="操"></div><div class="尾"></div><div class="限牌"></div></div></div>';
  if (!頁.querySelector('.警')) 頁.innerHTML = `<div class="警"><div class="頭"></div><div class="橫們"></div><div class="主區"></div><div class="下"><div class="次"></div><div class="操"></div><div class="尾"></div></div></div>`;
  const 放 = (q, h) => { const e = 頁.querySelector(q); if (e._h !== h) { e._h = h; e.innerHTML = h; } }; // 沒變就不動，按鈕才不會按不到
  const 機速 = E.speed ?? (!連 && GPS && Date.now() - GPS.時 < 6000 ? GPS.速 : null);
  if (圖版) {
    放('.頭', `<button class="態 ${已連() ? 中斷 ? '斷' : 靜 ? '靜' : '好' : ''}" data-做="連線選單">${中斷 ? '資料中斷' : 靜 ? '靜音中' : 況}</button><button class="態 換" data-做="換版">大字版</button>`);
    放('.速', `<div class="數 ${超過 ? '超' : ''}">${速字(機速)}</div><div class="小">${公() ? '公里/時' : 'mph'}</div>${向 === '--' && !狀?.volt ? '' : `<div class="資">${向 === '--' ? '' : `<span>${向}</span>`}${狀?.volt ? `<span>${狀.volt.toFixed(1)} V</span>` : ''}</div>`}`); // 連線、大字版、方向、電壓都放下面，上面留給警報和路（2027-01-02 用戶選 A）
  } else 放('.頭', `<div><div class="數 ${n && !中斷 ? 'K' : 'grey'}">${中斷 ? '--' : n}</div><div class="小">訊號</div></div>
   <div class="中"><button class="態 ${已連() ? 中斷 ? '斷' : 靜 ? '靜' : '好' : ''}" data-做="連線選單">${中斷 ? '資料中斷' : 靜 ? '靜音中' : 況}</button><div class="資"><span>${向}</span><span>${狀?.volt ? 狀.volt.toFixed(1) + ' V' : '-- V'}</span><span>${高 != null ? Math.round(公() ? 高 : 高 / .3048) + (公() ? ' 公尺' : ' 呎') : '--'}</span></div></div>
   <div class="右"><div class="數 ${超過 ? '超' : '綠'}">${速字(E.speed)}</div><div class="小">${公() ? '公里/時' : 'mph'}</div></div>`);
  let 橫 = '', 牌 = null; // 牌：右下角的限速牌，跟上面提示條講的是同一支
  if (狀?.相機) 橫 += 點條(/RED/i.test(狀.相機.種類) ? '闖紅燈照相' : '測速照相', [狀.相機.限速 && `速限 ${狀.相機.限速}`], 狀.相機.距離, blob?.[68] === 1 ? '公尺' : '呎');
  提示 = 選提示();
  const 桿 = E.pos && E.追.filter(t => !t.過頭).sort((a, b) => 距離(E.pos, a.g) - 距離(E.pos, b.g))[0]; // 追著的桿子：塞車開超過一分鐘也不會消失，兩支很近時先顯示前面那支
  if (桿 && (!提示 || 提示.g === 桿.g || 提示.g.類 !== '固定' || 距離(E.pos, 提示.g) > 距離(E.pos, 桿.g))) {
    const 超 = o.桿超 && E.桿超速(桿.速限, 桿.g); 牌 = { 速限: 桿.速限, 慢: 桿.g.慢, 慢道: 桿.g.慢道 };
    橫 += 點條(E.全名(桿.g, false), [桿.速限 && `速限 ${桿.速限}`, 桿.g.慢 && `慢車道 ${桿.g.慢}`, 超 && '超速了', 桿.g.層 === '?' && '高架或平面不確定'], 十(桿.g), '公尺', 超);
  } else if (提示 && E.pos) { // 距離跟著變；開過去就收掉
    if (!提示.對向) 牌 = 提示.g;
    橫 += 點條((提示.對向 ? '反方向' : '') + E.全名(提示.g, false), [提示.g.速限 && `速限 ${提示.g.速限}`, 提示.g.慢 && `慢車道 ${提示.g.慢}`, 提示.g.層 === '?' && '高架或平面不確定'], 十(提示.g));
  }
  const 停 = 已連() && !連?.示範 ? 定位停() : 0, z = o.固定 && E.區; if (!牌?.速限 && z) 牌 = z;
  if (z) 橫 += 停 ? '<div class="橫 藍">區間測速中，收不到定位，出隧道再算平均</div>' : `<div class="橫 ${z.均 > z.速限 + 寬 && z.速限 ? '' : '藍'}">區間平均 ${z.均 ?? '--'}${z.速限 ? `，速限 ${z.速限}` : ''}，剩 ${(Math.max(0, z.長 - z.走) / 1000).toFixed(1)} 公里</div>`;
  else if (停) 橫 += `<div class="橫">手機定位中斷${o.固定 ? '，固定測速暫停提醒' : ''}</div>`;
  else if (拒 && 已連() && o.固定) 橫 += '<div class="橫">Bluefy 沒有定位權限，固定測速不會提醒</div>';
  if (離 && Date.now() < 離.到) 橫 += `<button class="橫" data-做="收離">剛剛停了 ${多久(離.久)}，那段沒有提醒。開車時請讓這個畫面開著</button>`;
  if (過) 橫 += `<div class="橫">這附近你遇過 ${過} 次 Ka${o.雷射 ? '／雷射' : ''}</div>`;
  if (啞 && o.語音) 橫 = `<button class="橫" data-做="試音">語音沒有聲音，點這裡再試一次</button>${橫}`;
  放('.橫們', 橫);
  const 警 = !中斷 && s && !s.因 && s.mute === 1; 頁.classList.toggle('閃', !!(警 && o.閃爍 && E.要閃(s))); 頁.classList.toggle('黃', s?.band === 'Ka'); // K 閃紅、Ka 閃黃
  const 未 = 況 === '未連線', 連鈕 = 已連() ? '' : 未 ? `<button class="鈕 主" data-做="連">連接 Uniden</button><button class="鈕" data-做="示範">看示範</button>` : '<button class="鈕" data-做="斷">取消</button>';
  if (圖版) 放('.頂', 已連() ? '' : `<button class="上主" data-做="${未 ? '連' : '斷'}">${機圖}<span><b class="${斷於 && 未 ? '斷了' : ''}">${!未 ? 況 : 斷於 ? '剛剛斷了，請重新連接' : `連接 Uniden`}</b><small>${!未 ? `等 ${機名()} 回應，點這裡取消` : 斷於 ? `網頁 ${多久(Math.max(0, Date.now() - 斷於))}前被關掉，之後都沒有提醒` : '開機後點這裡'}</small></span></button>${未 && !斷於 ? '<button class="鈕" data-做="示範">看示範</button>' : ''}`); // 上方一整條像 R8 Companion，車速維持左下、回到我在右下（2027-01-02 用戶）
  if (!已連()) { // 平常不寫說明文字，只有出事才寫；配對步驟在「R8 設定」頁
    const 事 = 未 ? `${斷於 && !圖版 ? `<div class="待 斷了">剛剛斷了，請重新連接</div><div style="margin-top:8px">網頁 ${多久(Math.max(0, Date.now() - 斷於))}前被關掉，之後都沒有提醒</div>` : ''}${E.行程?.靜地?.length ? `<button class="鈕" data-頁="紀錄" style="margin-top:10px">上一趟有 ${E.行程.靜地.length} 個地方沒叫，看有沒有學錯</button>` : ''}${雲.鑰 && 雲.幾天沒備() >= 3 ? `<p class="小"><span class="提">自動備份已經 ${雲.幾天沒備()} 天沒成功</span></p>` : ''}` : '';
    放('.主區', 圖版 ? 事 : `${斷於 && 未 ? '' : `<div class="待" style="color:inherit">${未 ? `連接你的 Uniden` : 況}</div>`}${事}<div class="排" style="width:min(300px,100%);margin-top:14px">${連鈕}</div>`);
  }
  else if (中斷) 放('.主區', `<div class="待 斷了">${機名()} 資料中斷</div><div style="margin-top:8px">現在看不出有沒有測速，請自己注意</div><div class="小" style="margin-top:8px">正在自動重新連線；一直沒好就把 ${機名()} 關掉再開</div>`);
  else if (圖版 && !s) 放('.主區', ''); // 沒訊號就不出現那一條，有訊號才出來（2027-01-02 用戶）
  else if (圖版) 放('.主區', `<div class="${類(s)}"><div class="一"><span class="頻">${頻名(s).replace(' POP', '<small>POP</small>')}</span><span class="赫">${赫(s).replace(' GHz', '')}</span>${(c => c ? `<b class="分 ${c.類}${c.標.length > 5 ? ' 長' : ''}">${c.標.replace('，', '<br>')}</b>` : '')(標(s))/* 判斷放數字右邊、色塊底（2027-01-02 用戶選甲）；長的拆兩行 */}${箭(s.dir, '箭')}</div>${o.強度條 && !s.雷射 ? `<div class="強" role="img" aria-label="強度 ${s.bars} 格">${[...Array(8)].map((_, i) => `<i${i < s.bars ? ' class="亮"' : ''}></i>`).join('')}</div>` : ''}</div>
     ${(L => L.length ? `<div class="因">${L.join('，')}</div>` : '')([s.因 || 靜名(s), s.雷射 || o.強度條 ? '' : s.bars + ' 格'].filter(Boolean))/* 箭頭和格子已經畫了方向、格數，文字不重講（2027-01-02 用戶） */}`);
  else if (!s) 放('.主區', `<div class="待">目前沒有訊號</div><div class="小" style="margin-top:8px">附近 1 公里有 ${E.附近誤報()} 個誤報地點</div>`);
  else {
    放('.主區', `<div class="${類(s)}" style="width:100%">${箭(s.dir, '箭')}<div class="頻">${頻名(s)}</div><div class="赫">${赫(s)}</div>
     ${((c, 說) => c ? `<div class="分 ${c.類}${說 ? ' 併' : ''}">${c.標}${說 ? `<span>，${說}</span>` : ''}<small>${c.由}</small></div>` : 說 ? `<div class="因">${說}</div>` : '')(標(s), s.因 || 靜名(s))}</div>
     ${o.強度條 && !s.雷射 ? `<div class="強 ${類(s) === '靜了' ? '靜' : ''}" role="img" aria-label="強度 ${s.bars} 格">${[...Array(8)].map((_, i) => `<i${i < s.bars ? ' class="亮"' : ''}></i>`).join('')}</div>` : ''}`);
  }
  放('.次', (中斷 ? [] : L).slice(1, 4).map(x => `<div class="${類(x)}"><b>${頻名(x)}</b><span>${赫(x).replace(' GHz', '')}</span><i class="格" role="img" aria-label="強度 ${x.bars} 格">${[...Array(8)].map((_, i) => `<i${i < x.bars ? ' class="亮"' : ''}></i>`).join('')}</i>${箭(x.dir)}</div>`).join(''));
  // 警報頁的「靜音」「這是誤報」2027-01-02 用戶說用不到，拿掉了；要靜音按 R8 機身，誤報到「紀錄」頁標
  if (圖版) 放('.限牌', 牌?.速限 && 牌.慢道 ? `<span>慢車道<b>${牌.速限}</b></span>` : 牌?.速限 ? `<b role="img" aria-label="速限 ${牌.速限}">${牌.速限}</b>${牌.慢 ? `<span>慢車道<b>${牌.慢}</b></span>` : ''}` : '');
  放('.操', 圖版 && 景況 === '拖開' ? `<button class="鈕 準" data-做="跟回" aria-label="回到我">${準星}</button>` : '');
  // 平常不佔位子，有事才寫
  放('.尾', (圖版 && 景況 === '壞' ? '地圖載不到，警報照常' + (已連() ? '<br>' : '') : '') + (已連() ? [!GPS && '手機還沒定位', 狀 && !狀.定位 && `${機名()} GPS 定位中`].filter(Boolean).join('<br>') : ''));
  if (圖版) 景?.看向(已連() ? 目標() : null, 頁.querySelector('.橫們')?.getBoundingClientRect());
  if (圖版) 景?.留白(已連() ? 頁.querySelector('.條').getBoundingClientRect() : undefined); // 警報卡在上面（2027-01-02 用戶選 B），車固定在下半部
}

// ---- 表單頁 ----
// 最後一小段綁在一起換行，才不會剩一兩個字自己一行（手機瀏覽器對中文沒有這功能）
const 齊 = t => { if (!t || /[<&]/.test(t)) return t ?? ''; const 段 = t.match(/[^，、；。：]+[，、；。：）」]*$/)?.[0] ?? '', 尾 = (段.length >= 3 && 段.length <= 7 ? 段 : t.match(/(?:[\w.]+ ?)?.{4}$/)?.[0])?.trimStart(); return 尾 && 尾.length < t.length ? `${t.slice(0, -尾.length)}<span class="整">${尾}</span>` : t; };
const 勾 = (k, 名, 說 = '') => `<label class="行"><span>${名}${說 ? `<small>${齊(說)}</small>` : ''}</span><input type="checkbox" switch data-偏="${k}" ${E.偏好[k] ? 'checked' : ''}></label>`;
const 數 = (k, 名, 開, 說 = '', min = 0, max = 200, step = 1) => `<div class="行"><span>${名}${說 ? `<small>${齊(說)}</small>` : ''}</span><input type="number" inputmode="decimal" aria-label="${名}" min="${min}" max="${max}" step="${step}" data-偏="${k}" value="${E.偏好[k]}">${開 ? `<input type="checkbox" switch aria-label="開啟${名}" data-偏="${開}" ${E.偏好[開] ? 'checked' : ''}>` : ''}</div>`;
const 字 = (k, 名) => `<label class="行"><span>${名}</span><input type="text" maxlength="30" data-偏="${k}" value="${安(E.偏好[k])}"></label>`;
const R4選項 = { 48: ['訊號最強優先', 'Ka 優先'] }; // R4 跟 R8 不一樣的選項
function 值欄(d) {
  if (是R4() && R4選項[d.w]) d = { ...d, o: R4選項[d.w] };
  const v = 讀設定(blob, d);
  if (d.act) return `<button class="鈕 險" data-清="${d.w}">執行</button>`;
  if (d.hz) return `<input type="number" inputmode="numeric" aria-label="${d.n}" min="${d.hz[0]}" max="${d.hz[1]}" value="${v}" data-設="${d.w}" style="width:104px">`;
  if (d.spd) return `<input type="number" inputmode="numeric" aria-label="${d.n}" min="0" max="200" value="${v}" data-設="${d.w}">`;
  if (d.o.length === 2 && d.o[0] === '關') return `<input type="checkbox" switch data-設="${d.w}" ${v ? 'checked' : ''}>`;
  return `<select data-設="${d.w}" aria-label="${d.n}">${d.o.map((x, i) => `<option value="${i}" ${i === v ? 'selected' : ''}>${x}</option>`).join('')}${v >= d.o.length ? `<option selected disabled>未知（${v}）</option>` : ''}</select>`;
}
function 更新設定頁() {
  const 區 = $('#設區'); if (!區) return 畫();
  if (區.contains(document.activeElement) && document.activeElement.type === 'number') return;
  const 有 = 設定表.filter(d => d.act || 讀設定(blob, d) != null), q = 搜.trim().toLowerCase();
  const 列 = d => `<label class="行"><span>${齊(d.n)}${(t => t ? `<small>${齊(t)}</small>` : '')([d.t, d.spd && d.off && '0＝關', d.hz ? 'MHz' : d.spd && blob[68] !== 1 && 'mph'].filter(Boolean).join('，'))}${q ? `<small class="英">${d.en}</small>` : ''}</span>${值欄(d)}</label>`;
  const 組 = Object.groupBy ? Object.groupBy(有, d => d.c) : 有.reduce((a, d) => ((a[d.c] ??= []).push(d), a), {});
  區.innerHTML = q ? `<div class="卡" style="margin-top:10px">${有.filter(d => (d.n + d.en + (d.t || '')).toLowerCase().includes(q)).map(列).join('') || '<div class="行">找不到，換個字試試</div>'}</div>`
    : Object.entries(組).map(([c, l]) => `<details data-組="${c}" ${開著.has(c) ? 'open' : ''}><summary>${c}（${l.length}）</summary><div class="卡">${l.map(列).join('')}</div></details>`).join('');
  $('#隱藏').textContent = `你的 ${機名()} 沒有回報的 ${設定表.length - 有.length} 項已隱藏。`;
}
const 鎖況 = k => k.手動 ? '你按的誤報' : k.鎖 ? `自動門${E.偏好.學習K ? '，不叫' : '，照樣會叫'}` : k.別學 ? (k.錯 ? '判斷錯過，不再自動靜音' : '你解除過，不再學') : k.次 >= 學會次 ? `學習中，還要 ${Math.max(1, 學會天 - (k.日?.length ?? 1))} 個不同天` : `學習中（${k.次}/${學會次}）`;
const 誤報列 = () => { // 近的排前面
  const 遠近 = k => E.pos || 我 ? 距離(E.pos ?? 我, k) : 0, 列 = E.鎖點.map(k => [k, 遠近(k)]).sort((a, b) => a[1] - b[1]).slice(0, 50);
  return 列.length ? `<div class="卡" style="margin-top:10px">${列.map(([k, d]) => `<div class="行"><span>${安(k.band)} ${(k.mhz / 1000).toFixed(3)}${項(鎖況(k), (E.pos || 我) && `離你 ${d < 1000 ? Math.round(d / 10) * 10 + ' 公尺' : 程(d)}`)}</span><button class="鈕 險" data-刪鎖="${安(k.id)}">刪除</button></div>`).join('')}</div>` : '';
};
const 圖類 = g => g.名 === '區間測速' ? '區間' : g.類; // 提醒開關跟固定測速同一個，只有地圖上分開
const 色 = { 固定: '#ff9500', 區間: '#00b3a9', 區終: '#00b3a9', 移動: '#ffd60a', 紅燈: '#ff5fa2', 科技: '#4fb4ff', 違停: '#4fb4ff', 噪音: '#a06bff' }, 數類 = 類 => E.執法點.filter(g => g.類 === 類).length, 數路 = 類 => E.路段.filter(z => z.類 === 類).length;
const 標 = s => { const 判 = E.判斷(s); if (判?.標) return 判; if (判 && (判.名 === '像自動門' || 判.名 === '像旁邊的車')) return { ...判, 標: 判.名 }; const c = E.分類(s); return c && { ...c, 標: c.桿 ? '固定測速桿' : `疑似${c.類}` }; };
const 語字 = { 完: '有唸', 猜: '有唸', 啞: '沒聲音', 切: '被打斷', 過: '沒唸到', 免: '不唸' }; // 猜＝有開始唸，手機沒回報唸完
// 排版：項＝一行好幾個短項目，要換行只在項目之間換，不會把「最強 1 格」拆開；句＝說明文字一句一行（2027-01-02 用戶：要對齊、直覺好讀）
const 項 = (...L) => `<small class="項">${L.filter(Boolean).map(x => `<span>${x}</span>`).join(' ')}</small>`, 句 = t => `<p class="小 句">${t.match(/[^。]+。?/g).map(x => `<span>${齊(x)}</span>`).join('')}</p>`;
const 判字 = r => { const c = E.判斷(r, r.lat != null ? r : null); return r.band === '雷射' || r.報 ? '' : `<div class="判"><b class="分 ${c?.類 ?? '不明'}">${安(c?.名 ?? '還不確定')}</b>${c ? `<small>${齊(安(c.由))}</small>` : ''}</div>`; };
const 靜地列 = () => (E.行程?.靜地 ?? []).map((x, i) => { const k = E.鎖點.find(k => k.id === x.id && k.鎖); return `<div class="行 靜地"><span>${安(x.band)} ${(x.mhz / 1000).toFixed(3)}${項(new Date(x.時).toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' }), x.手動 ? '你按的誤報' : '自動學會', `最強 ${+x.峰} 格`, x.次 > 1 && `${+x.次} 次`)}</span><div class="報"><button class="鈕" data-看="${i}">看地圖</button>${k ? `<button class="鈕 險" data-錯="${安(x.id)}">學錯了，恢復</button>` : `<span class="小">${x.解 ? `已自己解開：${安(x.解)}` : '下次會叫'}</span>`}</div></div>`; }).join('');
const 日時 = t => new Date(t).toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
const 雲卡 = () => 雲.鑰 ? `<div class="行"><span>自動備份到雲端<small>${雲.上次 ? '上次備份：' + 日時(雲.上次) : '還沒備份過'}${雲.空 ? '<br>這支手機還沒有資料，先不備份，免得蓋掉雲端的' : ''}${雲.錯 ? `<br><span class="提">剛剛沒成功：${安(雲.錯)}，會自己再試</span>` : ''}</small></span></div><div class="行 雙"><button class="鈕" data-做="雲傳">立刻備份</button><button class="鈕" data-做="雲還原">從雲端還原</button></div>` : '<div class="行"><span>自動備份到雲端<small>還沒開通</small></span><button class="鈕 主" data-做="雲開通">貼上連結</button></div>';
let 人們 = null, 人錯 = ''; // 車友名單，只有自己的手機看得到
const 人卡 = () => (人們 ? 人們.map((x, i) => `<div class="行"><span>${安(x.n)}${x.off ? '（已停用）' : ''}<small>${x.c}，${x.phones ? `${x.phones} 支手機，最近 ${日時(x.last)}` : '還沒用過'}</small></span><button class="鈕" data-人="${i}">管理</button></div>`).join('') || '<div class="行 小">還沒有車友</div>' : `<div class="行 小">${人錯 ? 安(人錯) : '讀取中'}</div>`);
const 更新人卡 = () => { const e = $('#人卡'); if (e) e.innerHTML = 人卡(); };
async function 讀人() { if (!雲.鑰) return; try { 人們 = (await 雲.叫('/people')).list; 人錯 = ''; } catch (e) { 人錯 = e.message; } 更新人卡(); }
const 邀請 = 碼 => `R8 中文版，你的通行碼：${碼}\n\nR4、R4w、R8、R8w 都可以用。\n\n1. iPhone 到 App Store 裝免費的 Bluefy\n2. 用 Bluefy 開 https://r8tw.pages.dev\n3. 輸入通行碼，再按「連接 Uniden」\n\n開車時畫面要開著才會提醒。雷射警報預設關閉，需要的到「靜音」頁的「畫面」打開。這是自己做的測試版，僅供參考，請照速限開。通行碼一人一組，不要轉給別人。`;
async function 給邀請(x) {
  const 答 = 問(`給${安(x.n)}的訊息`, `<textarea id="邀文" rows="9" readonly aria-label="給車友的訊息">${安(邀請(x.c))}</textarea>`, [['關閉', '', ''], ['複製', '主', '是']]);
  if (await 答 !== '是') return; try { await navigator.clipboard.writeText(邀請(x.c)); 說('已複製，到 LINE 貼上'); } catch { 說('沒辦法自動複製，請長按文字複製'); setTimeout(() => 給邀請(x), 1500); }
}
async function 管人(x) {
  const 答 = await 問(安(x.n), `<p class="小">${x.c}<br>用過 ${x.phones} 支手機，最多 2 支。${x.off ? '已停用。' : `停用後，他下次連接 Uniden 就會被擋。`}</p>`, [['看邀請訊息', '主', '訊'], ['換手機（清掉用過的手機）', '', '換'], x.off ? ['恢復使用', '', '開'] : ['停用', '險', '停'], ['關閉', '', '']]);
  if (答 === '訊') return 給邀請(x); if (!答) return;
  try { 人們 = (await 雲.叫('/person-set', { c: x.c, ...(答 === '換' ? { reset: true } : { off: 答 === '停' }) })).list; 更新人卡(); 說({ 換: '好了，請他用新手機輸入同一組通行碼', 開: '已恢復', 停: '已停用' }[答]); } catch (e) { 說(e.message); }
}
async function 輸碼() { // 要在按鈕之外另外按一次連接：藍牙一定要你親手按才會開
  const 因 = 通.因, 答 = 問('輸入通行碼', `${因 ? `<p class="提">${因}</p>` : ''}<input type="text" id="通碼" aria-label="通行碼" placeholder="XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false">`, [['取消', '', ''], ['確定', '主', '是']]), 格 = $('#通碼');
  格.value = 通.證?.碼 ?? ''; 格.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); 框.close('是'); } }; 格.focus();
  if (await 答 !== '是') return; const 碼 = 找碼(格.value); if (!碼) return 說('通行碼是 8 個英文和數字'); 說('確認中');
  const 果 = await 通.開通(碼); 說(果 === 'ok' ? `通行碼可以用，再按一次「連接 Uniden」` : 擋因[果] || '沒有網路，請再試一次');
}
const 更新雲卡 = () => { const e = $('#雲卡'); if (e) e.innerHTML = 雲卡(); };
const 頁面 = {
  設定() {
    if (!已連() || !blob) return `<h1>設定</h1>${句(`連上 ${機名()} 後，這裡會列出全部設定，改了直接寫進 ${機名()}。`)}<h2>第一次要先配對</h2>${句(`1. 把 R8 Companion 完全關掉，${機名()} 一次只能連一個。2. ${機名()} 按 MENU，找到 BT Pairing。3. 再按一次 MENU 啟動，回來按「連接 Uniden」。`)}<div class="排"><button class="鈕 主" data-做="連">連接 Uniden</button><button class="鈕" data-做="示範">看示範</button></div>`;
    return `<h1>設定</h1><input type="search" id="搜" placeholder="找設定，例如：音量、K 頻、顏色" aria-label="找設定" value="${安(搜)}"><div id="設區"></div><p class="小" id="隱藏"></p>
    <h2>備份</h2><p class="小">${存.讀(原鍵(), null) ? '第一次連線時的設定已自動備份在這支手機（' + new Date(存.讀(原鍵()).時).toLocaleDateString('zh-TW') + '）。' : `連上真的 ${機名()} 後會自動備份原本的設定。`}</p><button class="鈕" data-做="還原" ${存.讀(原鍵(), null) ? '' : 'disabled'}>還原成一開始的設定</button>`;
  },
  靜音() {
    const o = E.偏好;
    return `<h1>靜音規則</h1>${句((o.雷射 ? '雷射、' : '') + '疑似測速的訊號，永遠不會被自動靜音。你自己按的靜音，程式不會改掉。')}
    <h2>響一段時間後靜音（秒）</h2><div class="卡">${數('Ka秒', 'Ka 頻', 'Ka秒開', '建議關著', 1, 120)}${數('K秒', 'K 頻', 'K秒開', '建議關著：測速多在 K 頻', 1, 120)}${數('X秒', 'X 頻', 'X秒開', '', 1, 120)}${數('變強', '變強就恢復聲音', '變強開', '強度到幾格（1～8）', 1, 8)}</div>
    <h2>自動過濾</h2><div class="卡">${數('低速', '低速時 X 靜音', '低速開', '時速低於多少', 1, 200)}${勾('低速含K', '低速時 K 也靜音')}${勾('低速含Ka', '低速時 Ka 也靜音')}${勾('弱訊號', '微弱的 X、K 靜音', '只有 1 格時不叫')}${勾('跟車', '旁邊車子的 K 靜音', '跟著你跑超過 1.5 公里才靜音')}${勾('後K', '後方 K 靜音')}${勾('後X', '後方 X 靜音')}</div>
    <h2>畫面</h2><div class="卡">${勾('地圖', '警報頁用地圖', '關著＝大字版')}${勾('雷射', '雷射警報', '關著＝不顯示、不唸、不記錄')}${勾('強度條', '強度格')}${勾('過去提醒', `過去遇過 Ka${o.雷射 ? '／雷射' : ' '}的地方提醒`, '只看你自己的紀錄')}${勾('閃爍', '重要警報整個螢幕閃', `K${o.雷射 ? '、雷射' : ''} 閃紅，Ka 閃黃`)}${勾('公制', '用公里')}</div>`;
  },
  語音() {
    return `<h1>語音</h1><div class="卡">${勾('語音', '語音播報')}${勾('提示音', '手機也發出嗶聲', '訊號越強越快')}${數('語音量', '音量（%）', '', '', 0, 100)}${數('語速', '語速（100＝正常）', '', '', 50, 200)}${數('延遲', '警報後幾秒才唸', '', '', 0, 10, .5)}${數('超速', '超速提醒（公里/時）', '超速開', '', 20, 200)}</div>
    <h2>哪些要唸</h2><div class="卡">${勾('語音K', 'K 頻')}${勾('說K數', 'K 頻報數字', '例如「K 頻 二四點一三七」')}${勾('語音Ka', 'Ka 頻', '台灣很少用，預設不唸，畫面照樣閃黃')}${勾('語音X', 'X 頻')}${勾('說方向', '方向')}${勾('說分類', '固定測速桿／疑似干擾', '疑似測速不唸，畫面上看得到')}${勾('說頻率', '其他頻段也報完整數字')}${勾('說強度', '強弱')}${勾('說多個', '有幾個訊號')}${勾('說地點', '自訂地點')}${勾('說解除', '警報解除')}${勾('說連線', '連線／斷線')}</div>
    <h2>自訂唸法</h2><div class="卡">${字('詞K', 'K 頻')}${E.偏好.雷射 ? 字('詞雷射', '雷射') : ''}${字('詞X', 'X 頻')}${E.偏好.語音Ka ? 字('詞338', 'Ka 33.8') + 字('詞347', 'Ka 34.7') + 字('詞355', 'Ka 35.5') + 字('詞Ka', '其他 Ka') : ''}</div>
    <div class="排" style="margin-top:14px"><button class="鈕 主" data-做="試音">試聽</button><button class="鈕" data-做="語音重設">恢復預設</button></div>`;
  },
  地點() {
    const 鎖 = E.鎖點.filter(k => k.鎖).length;
    return `<div class="圖框"><h1>地點</h1><div id="圖"></div><button class="往設 看例" data-做="看例" aria-expanded="${例開}" aria-controls="圖例">圖示說明 <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="圖例" id="圖例" ${例開 ? '' : 'hidden'}>${[['固定', '測速'], ['區間', '區間測速'], ['移動', '移動測速'], ['紅燈', '闖紅燈'], ['科技', '科技執法、違停'], ['噪音', '噪音偵測']].map(([k, t]) => `<span>${圖標(k)}${t}</span>`).join('')}<span><i style="background:#ff3b30"></i>我加的</span><span><i style="background:#30b94a"></i>誤報</span>${E.偏好.畫紀錄 ? '<span><i style="background:#bf5af2"></i>抓到過的訊號</span>' : ''}${E.鎖點.some(k => !k.鎖 && !k.別學) ? '<span><i style="background:#8e8e93"></i>學習中</span>' : ''}</div><button class="找我" data-做="找我" aria-label="回到我的位置">${準星}</button><button class="往設" data-做="往設">提醒設定 <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></div>
    <div class="卡">${勾('學習K', '判斷是自動門就自動靜音', '同一處響過 5 次、分散 3 天才靜音')}${勾('畫紀錄', '地圖標出抓到過的訊號', `同一處只畫一點，目前 ${E.紀錄.filter(r => r.lat != null).length} 筆`)}</div>
    <h2>測速、闖紅燈、科技執法</h2><div class="卡">${勾('固定', '固定測速、區間測速提醒', `全國 ${E.固定點.length} 個點，${測速點日期} 的資料`)}${勾('移動', '常有移動測速提醒', `警察輪流去的 ${數類('移動')} 處、${數路('移動')} 條路`)}${勾('紅燈', '闖紅燈照相提醒', `${數類('紅燈')} 個路口，不測速`)}${勾('科技', '科技執法提醒', `${數類('科技')} 個點，像不讓行人、違規轉彎`)}${勾('違停', '違停執法提醒', `${數類('違停')} 個點`)}${勾('噪音', '噪音偵測提醒', `${噪縣} 縣市 ${數類('噪音')} 處、${數路('噪音')} 條路，不一定都在`)}${數('固定距', '幾公尺前提醒', '', '', 100, 1500, 50)}${勾('桿超', '超過那支桿子的速限 10 公里就警告', '例如速限 50，開到 61 才講')}${勾('桿倒', '快到時響兩聲、通過後說「已通過」', '大約 8 秒前響')}</div>
    <h2>我的測速點（${E.地點.length}）</h2><div class="卡">${E.地點.map((g, i) => `<div class="行"><span>${安(g.名)}<small>${g.距離} 公尺前提醒${g.車速 ? `，車速 ${g.車速} 以上才提醒` : ''}</small></span><button class="鈕 險" data-刪地="${i}">刪除</button></div>`).join('') || '<div class="行 小">還沒有，點地圖新增</div>'}</div>
    <h2>誤報地點（鎖定 ${鎖}，學習中 ${E.鎖點.filter(k => !k.鎖 && !k.別學).length}）</h2><button class="鈕 險" data-做="清鎖" ${E.鎖點.length ? '' : 'disabled'}>全部清除</button>${誤報列()}
    ${雲.鑰 ? `<h2>備份</h2>${句('設定、地點、紀錄都會備份，只有你的手機能讀。刪錯可以退回最近 30 個備份日。')}<div class="卡" id="雲卡">${雲卡()}</div><div class="排" style="margin-top:10px"><button class="鈕" data-做="備份">備份到檔案</button><button class="鈕" data-做="匯入">從檔案還原</button></div>
    <h2>車友通行碼</h2><div class="卡" id="人卡">${人卡()}</div><button class="鈕" style="margin-top:10px" data-做="加人">新增車友</button>` : ''}`;
  },
  紀錄() {
    const t = E.行程, 分 = t ? Math.round(((已連() ? Date.now() : t.末 ?? t.起) - t.起) / 60000) : 0, 靜 = 靜地列(), 疑 = []; let 還有 = E.紀錄.length > 看幾筆;
    if (只疑) { 還有 = false; for (const r of E.紀錄) if (不確定(r)) { if (疑.length >= 看幾筆) { 還有 = true; break; } 疑.push(r); } } const 列紀 = 只疑 ? 疑 : E.紀錄.slice(0, 看幾筆);
    return `<h1>紀錄</h1>${t ? `<div class="卡"><div class="行"><span>${已連() ? '本趟' : '上一趟'}<small>${分} 分鐘，${程(t.距離)}</small></span><span>Ka ${t.Ka}　K ${t.K}　X ${t.X}${E.偏好.雷射 ? `　雷射 ${t.雷射}` : ''}　其他 ${t.其他}</span></div>${(L => L.length ? `<div class="行"><span>程式判斷<small>${L.map(([名, n]) => `${名} ${n} 個`).join('、')}</small></span></div>` : '')(E.這趟判斷())}<div class="行"><span>自動靜音</span><span>${t.靜音} 次</span></div>${t.停 ? `<div class="行"><span>網頁停住，沒有提醒</span><span class="提">${多久(t.停)}</span></div>` : ''}</div>` : ''}${靜 ? `<h2>這趟沒叫的誤報地點</h2>${句('像測速的，按「學錯了」下次就會叫。')}<div class="卡">${靜}</div>` : ''}
    <h2>警報（${E.紀錄.length}）</h2>${句('停好車再標，下次會照你標的提示。再按一次就取消。')}${E.紀錄.length ? `<button class="鈕 ${只疑 ? '選' : ''}" style="margin:0 0 12px" aria-pressed="${只疑}" data-做="只疑">只看不確定的${只疑 ? `（${疑.length}${還有 ? '＋' : ''}）` : ''}</button>` : ''}<div class="卡">${列紀.map(r => `<div class="行 錄"><span><b class="${['Ka', 'K', 'X', '雷射'].includes(r.band) ? r.band : '他'}">${r.band}</b> ${r.mhz ? (r.mhz / 1000).toFixed(3) : 安(r.槍)}</span><span class="小 響">${r.因 || '有響'}${語字[r.語] && !(r.因 && r.語 === '免') ? `，<span${r.語 === '啞' ? ' class="提"' : ''}>${語字[r.語]}</span>` : ''}</span><div class="細項">${項(日時(r.時), 方向名稱[r.dir], `最強 ${r.峰} 格`, r.速 > 0 && 速字(r.速) + (公() ? ' 公里/時' : ' mph'))}${判字(r)}</div>${r.mhz || r.lat != null ? `<div class="報">${r.mhz ? `<button class="鈕 ${r.報 === '測速' ? '選' : ''}" aria-pressed="${r.報 === '測速'}" data-報="測速" data-時="${r.時}" data-頻="${r.mhz}">是測速</button><button class="鈕 ${r.報 === '干擾' ? '選' : ''}" aria-pressed="${r.報 === '干擾'}" data-報="干擾" data-時="${r.時}" data-頻="${r.mhz}">是干擾</button>` : ''}${r.lat != null ? `<button class="鈕 看" data-看錄="${r.時}" data-頻="${r.mhz}">看地圖</button>` : ''}</div>` : ''}</div>`).join('') || `<div class="行 小">${只疑 && E.紀錄.length ? '沒有不確定的，都判斷好或標過了' : '還沒有警報'}</div>`}</div>
    ${還有 ? `<button class="鈕" style="margin:14px 10px 0 0" data-做="多看">再看 200 筆${只疑 ? '' : `（還有 ${E.紀錄.length - 看幾筆}）`}</button>` : ''}${E.紀錄.length ? '<button class="鈕 險" style="margin-top:14px" data-做="清紀錄">清除紀錄</button>' : ''}`;
  },
};
const 機圖 = '<img class="機" src="R8機.webp" alt="" width="473" height="341">'; // 從用戶給的截圖去背（2027-01-02）
const 準星 = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.500"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="1.800" fill="currentColor"/></svg>';
const 圖示 = { 警報: '<path d="M12 20v-6M5 13a7 7 0 0 1 14 0M2 13a10 10 0 0 1 20 0M9 20h6"/>', 設定: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>', 靜音: '<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/>', 語音: '<path d="M4 9v6h4l5 4V5L8 9zM17 8a6 6 0 0 1 0 8M19.500 5a10 10 0 0 1 0 14"/>', 地點: '<path d="M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>', 紀錄: '<path d="M5 6h14M5 12h14M5 18h9"/>' };
// 下面的選單平常收成一顆鈕，點開才列出來
let 選開 = false, 例開 = false; // 例開＝地點頁的圖示說明，平常收成一顆按鈕（2027-01-02 用戶選 C）
function 畫列() {
  $('#列').innerHTML = `<div class="選面" id="選面" ${選開 ? '' : 'hidden'}>${Object.keys(圖示).map(k => `<button data-頁="${k}" ${k === 在 ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${圖示[k]}</svg>${k}</button>`).join('')}<details><summary>網頁版本 ${網頁版}</summary><span>地圖 © OpenFreeMap © OpenMapTiles © OpenStreetMap</span></details></div>
   <div class="選排">${在 === '警報' ? '' : '<button class="選鈕" data-頁="警報">回警報</button>'}<button class="選鈕" data-做="選單" aria-expanded="${選開}" aria-controls="選面"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${選開 ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'}"/></svg>${選開 ? '關閉' : '選單'}</button>${在 === '警報' && !E.偏好.地圖 && !選開 ? '<button class="態 換圖" data-做="換版">地圖版</button>' : ''}</div>`; // 大字版右下角、跟地圖版的「大字版」同一個位置，按同一處來回切（2027-01-02 用戶）
}
// 地圖版警報頁後面的地圖：第一次用到才載，切到別頁只是蓋住
let 景 = null, 景況 = '';
const 淺色 = matchMedia('(prefers-color-scheme: light)'); // 畫面顏色在 樣式.css 最下面；這裡只管地圖
async function 開景() {
  const 用 = 在 === '警報' && E.偏好.地圖; document.body.classList.toggle('有景', 用); 頁.classList.toggle('地圖版', 用); if (!用) return;
  開GPS(); if (景) { 景點(); 景走(); return; }
  if (景況 === '載') return; 景況 = '載';
  try {
    const { 景: C } = await import('./景.js'), c = new C($('#景圖'), { 拖: () => { 景況 = c.跟 ? '' : '拖開'; if (在 === '警報') 畫警報(); }, 壞: (是 = true) => { if (是) 景況 = '壞'; else if (景況 === '壞') 景況 = ''; } });
    await c.開(我 ?? { lat: 24.2, lng: 120.55 }, 淺色.matches); 景 = c; 景況 = ''; 景點(); 景走(); 淺色.onchange = () => 景?.換色(淺色.matches); if (c.淺 !== 淺色.matches) 景.換色(淺色.matches);
  } catch (e) { console.log('地圖載不到', e); 景況 = '壞'; setTimeout(() => { if (景況 === '壞' && !景) 開景(); }, 20000); } // 沒網路：過一會再試
}
// 直接畫在畫布上的圖示：三千多點各放一個網頁元件手機會卡。縮到看整個城市時改回圓點，不然全疊在一起
let 圖圈;
const 做圖圈 = () => L.CircleMarker.extend({
  _project() { L.CircleMarker.prototype._project.call(this); const z = this._map.getZoom(); if (this.options.旁 && z >= 13) { this._point.x += z < 15 ? 19 : 25; this._updateBounds(); } }, // 慢車道那支畫在快車道那支旁邊
  _update() { const z = this._map.getZoom(), o = this.options; this._邊 = !o.圖 || z < 13 ? 0 : z < 15 ? 19 : 25; this._radius = this._邊 ? this._邊 / 2 : o.小; L.CircleMarker.prototype._update.call(this); },
  _updatePath() { const r = this._renderer, n = this._邊; if (!n) return L.CircleMarker.prototype._updatePath.call(this); if (r._drawing && !this._empty()) r._ctx.drawImage(this.options.圖, this._point.x - n / 2, this._point.y - n / 2, n, n); },
});
// 只知道是哪條路的（移動測速、噪音），沿路每隔約 600 公尺放一個圖示
const 噪縣 = new Set(噪音點.map(x => x[3]).concat(噪音路.map(x => x[0])).map(x => x.slice(0, 3))).size;
const 路標們 = E.路段.flatMap(z => z.點.reduce((有, g) => (有.some(x => 距離(x, g) < 600) || 有.push(g), 有), []).map(g => ({ lat: g.lat, lng: g.lng, 類: z.類, 名: z.類 === '噪音' ? '噪音偵測重點路段' : '常有移動測速的路', 說明: z.名 + '（位置不固定）' })));
const 路段標 = () => 路標們.filter(g => E.偏好[g.類]);
function 景點() { 景?.放點([...路段標().map(g => ({ lat: g.lat, lng: g.lng, 色: 色[g.類], 圖: g.類, 字: g.類 === '噪音' ? '噪' : '移' })), ...E.執法點.filter(g => E.偏好[g.類] || g.類 === '科技' || g.類 === '違停').map(g => ({ lat: g.lat, lng: g.lng, 色: 色[g.類], 圖: g.類, 字: { 移動: '移', 紅燈: '紅', 科技: '科', 違停: '停', 噪音: '噪' }[g.類] })), ...(E.偏好.固定 ? E.固定點.map(g => ({ lat: (g.併 ?? g).lat, lng: (g.併 ?? g).lng, 色: '#ff9500', 字: '', 圖: 圖類(g), 旁: g.併 })).concat(E.區終.map(g => ({ lat: g.lat, lng: g.lng, 色: 色.區終, 圖: '區終' }))) : []), ...E.鎖點.filter(k => k.鎖).map(k => ({ lat: k.lat, lng: k.lng, 色: '#30b94a' })), ...E.地點.map(g => ({ lat: g.lat, lng: g.lng, 色: '#ff5a50' }))]); }
function 景走() { if (景 && 我 && 在 === '警報' && E.偏好.地圖 && !document.hidden) { 景.留白(頁.querySelector('.條')?.getBoundingClientRect()); 景.走(我, GPS && Date.now() - GPS.時 < 6000 ? GPS.向 ?? (連 ? E.course : null) : null, E.speed ?? GPS?.速 ?? 0); } }
function 畫() {
  畫列(); 開景();
  頁.classList.remove('閃'); 頁.classList.toggle('滿', 在 === '地點'); if (圖) { 圖.remove(); 圖 = 我點 = 我圈 = null; }
  if (在 === '地點' || (在 === '警報' && E.偏好.地圖)) 開GPS(); else if (!連) 關GPS(); // 沒連 R8 就只在看地圖時定位，省電
  if (在 === '警報') { if (!頁.querySelector('.警')) 頁.innerHTML = ''; 畫警報(); return; }
  頁.innerHTML = 頁面[在](); if (在 === '設定' && $('#設區')) 更新設定頁(); if (在 === '地點') { 畫圖(); 讀人(); }
}
let 只疑 = false; const 不確定 = r => { if (r.band === '雷射' || !r.mhz || r.報) return false; const c = E.判斷(r, r.lat != null ? r : null); return !c || c.類 === '不明'; };
let 看幾筆 = 200, 看點 = null, 圖 = null, L, 我點 = null, 我圈 = null, 跟 = true;
function 標我() { // 藍點跟著走；手指拖過地圖就不再拉回來，按右上的鈕才回來
  if (!圖 || !我) return; const p = [我.lat, 我.lng];
  if (我點) { 我點.setLatLng(p); 我圈.setLatLng(p).setRadius(我.準); }
  else { 我圈 = L.circle(p, { radius: 我.準, stroke: false, fillColor: '#3b9dff', fillOpacity: .15, interactive: false }).addTo(圖); 我點 = L.circleMarker(p, { radius: 8, color: '#fff', weight: 2.5, fillColor: '#0a84ff', fillOpacity: 1 }).addTo(圖).bindPopup('你在這裡'); }
  if (跟) 圖.setView(p, 圖.getZoom());
}
// 以前在哪裡抓到什麼訊號：同一處、同頻率的合成一點，寫最近一次和幾次。畫面上少於 25 個才寫字，不然疊成一團
function 畫訊號(點) {
  const 群 = new Map(); for (const r of E.紀錄) { // 新的在前
    if (r.lat == null || (r.band === '雷射' && !E.偏好.雷射)) continue;
    const k = [r.band, Math.round(r.mhz / 5), Math.round(r.lat / .0015), Math.round(r.lng / .0015)].join(), g = 群.get(k); if (g) { g.次++; g.峰 = Math.max(g.峰, +r.峰 || 0); } else 群.set(k, { r, 次: 1, 峰: +r.峰 || 0 });
  }
  const L組 = [...群.values()].map(g => { const r = g.r, 頭 = `${安(r.band)}${r.mhz ? ' ' + (r.mhz / 1000).toFixed(3) : ''}`; g.字 = `<b>${頭}</b><br>${日時(r.時)}${g.次 > 1 ? `<br>${g.次} 次` : ''}`; g.m = 點(r, '#bf5af2', `${頭}${g.次 > 1 ? `，抓到 ${g.次} 次` : ''}<br>最近 ${日時(r.時)}<br>最強 ${g.峰} 格${r.因 ? `<br>${安(r.因)}` : ''}`, 8); return g; });
  const 寫字 = () => { // 標籤不互相疊、也不蓋住別的紫點：下、上、右、左輪流試，都放不下就只留圓點（點了還是看得到）
    if (!圖) return; const b = 圖.getBounds(), 裡 = L組.filter(g => b.contains([g.r.lat, g.r.lng])), 放 = [], 寬 = 112, 點們 = 裡.map(g => 圖.latLngToContainerPoint([g.r.lat, g.r.lng])), 寫 = 裡.length <= 25 && 圖.getZoom() >= 13;
    for (const g of L組) {
      const i = 寫 ? 裡.indexOf(g) : -1, p = 點們[i], 高 = g.次 > 1 ? 56 : 40; let 向 = '';
      if (p) for (const [d, x, y] of [['bottom', p.x - 寬 / 2, p.y + 11], ['top', p.x - 寬 / 2, p.y - 11 - 高], ['right', p.x + 11, p.y - 高 / 2], ['left', p.x - 11 - 寬, p.y - 高 / 2]]) {
        if (放.some(r => x < r.x + 寬 && r.x < x + 寬 && y < r.y + r.高 && r.y < y + 高) || 點們.some((q, k) => k !== i && q.x > x - 8 && q.x < x + 寬 + 8 && q.y > y - 8 && q.y < y + 高 + 8)) continue;
        放.push({ x, y, 高 }); 向 = d; break;
      }
      if (向 === (g.向 ?? '')) continue; g.向 = 向; g.m.unbindTooltip();
      if (向) g.m.bindTooltip(g.字, { permanent: true, direction: 向, offset: { bottom: [0, 6], top: [0, -6], right: [6, 0], left: [-6, 0] }[向], className: '訊字' });
    }
  };
  圖.on('moveend', 寫字); 寫字();
}
async function 畫圖() {
  L ??= await import('./leaflet/leaflet-src.esm.js'); const 備圖 = await 載圖(); if (在 !== '地點' || 圖) return;
  跟 = !看點; const 中 = 看點 ?? 我 ?? E.pos ?? E.地點[0] ?? E.鎖點[0] ?? { lat: 24.2, lng: 120.55 };
  圖 = L.map('圖', { preferCanvas: true, zoomControl: false, maxZoom: 19 }).setView([中.lat, 中.lng], 看點 ? 17 : 15); const 看 = 看點; 看點 = null;
  const 這圖 = 圖, 片圖 = () => { if (圖 === 這圖) L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(圖); }; 圖.attributionControl.setPrefix(false).addAttribution('OpenFreeMap © OpenMapTiles © OpenStreetMap');
  import('./景.js').then(m => { if (圖 === 這圖) return m.底圖(圖, $('#圖'), 淺色, 片圖); }).catch(片圖); // 向量地圖才銳利；載不到退回圖片地圖
  const 點 = (p, c, t, r = 7) => L.circleMarker([p.lat, p.lng], { radius: r, color: '#fff', weight: 1.5, fillColor: c, fillOpacity: 1 }).addTo(圖).bindPopup(t);
  const 圖點 = (g, t, r) => new (圖圈 ??= 做圖圈())([(g.併 ?? g).lat, (g.併 ?? g).lng], { radius: r, 小: r, 圖: 備圖[圖類(g)], 旁: !!g.併, color: '#fff', weight: 1.5, fillColor: 色[圖類(g)], fillOpacity: 1 }).addTo(圖).bindPopup(t);
  for (const g of E.執法點) if (E.偏好[g.類] || g.類 === '科技' || g.類 === '違停') 圖點(g, `${E.全名(g)}<br>${安(g.說明)}`, 5);
  for (const g of 路段標()) 圖點(g, `${g.名}<br>${安(g.說明)}`, 5);
  if (E.偏好.固定) for (const g of E.區終) 圖點({ ...g, 類: '區終' }, `區間測速終點<br>${安(g.說明)}`, 6);
  if (E.偏好.固定) for (const g of E.固定點) 圖點(g, `${g.慢 ? g.名 : E.全名(g)}${g.端 ? '起點' : ''}${g.速限 ? ` 速限 ${g.速限}` : ''}<br>${安(g.說明)}${g.頻 ? `<br>車友量到 ${g.頻.map(f => [...new Set(f)].map(x => (x / 1000).toFixed(3)).join('～')).join('、')}` : ''}`, 6);
  for (const k of E.鎖點) 點(k, k.鎖 ? '#30b94a' : '#8e8e93', `${k.band} ${(k.mhz / 1000).toFixed(3)}<br>${k.鎖 ? '已鎖定' : 鎖況(k)}<br><button data-刪鎖="${安(k.id)}">刪除</button>`);
  for (const g of E.地點) 點(g, '#ff3b30', 安(g.名), 9);
  if (E.偏好.畫紀錄) 畫訊號(點); L.control.zoom({ position: 'bottomleft' }).addTo(圖);
  圖.on('dragstart', () => { 跟 = false; }); 標我();
  if (看) L.circleMarker([看.lat, 看.lng], { radius: 12, color: '#fff', weight: 3, fillColor: '#bf5af2', fillOpacity: 1 }).addTo(圖).bindPopup(`${安(看.band)}${看.mhz ? ' ' + (看.mhz / 1000).toFixed(3) : ''}<br>${日時(看.時)}<br>最強 ${+看.峰} 格${看.速 != null ? `　${速字(看.速)}${公() ? ' 公里/時' : ' mph'}` : ''}`, { autoPanPadding: [70, 60] }).openPopup();
  圖.on('click', e => { if (!例開) 新地點(e.latlng); }); // 說明開著時，點地圖只是收起說明
}
async function 新地點(p) {
  const 種 = ['測速照相', '流動測速', '闖紅燈照相', '區間測速', '學校路段', '自訂'];
  const r = await 問('新增測速點', `<label class="行" style="padding:8px 0"><span>自訂名稱</span><input type="text" id="點名" maxlength="20"></label><label class="行" style="padding:8px 0"><span>幾公尺前提醒</span><input type="number" id="點距" value="500" min="50" max="2000"></label><label class="行" style="padding:8px 0"><span>車速超過才提醒</span><input type="number" id="點速" value="0" min="0" max="200"></label>`, [...種.map(t => [t, '', t]), ['取消', '', '']]);
  if (!r) return;
  E.地點.push({ 名: r === '自訂' ? $('#點名').value.trim() || '自訂地點' : r, lat: p.lat, lng: p.lng, 距離: Math.min(2000, Math.max(50, +$('#點距').value || 500)), 車速: +$('#點速').value || 0 });
  存資料(); 畫(); 說('已新增');
}

// ---- 備份 ----
// 一律從存好的讀，示範的假資料才不會混進去
function 打包() { if (E.改過 && !連?.示範) 存資料(); return { 版: 5, 時: Date.now(), ...Object.fromEntries(備份項.map(k => [k, 存.讀(k, ['偏好', '原始設定', '原始設定R4'].includes(k) ? null : [])])) }; }
function 套用(d) {
  const 好 = x => Number.isFinite(x?.lat) && Number.isFinite(x?.lng), 頻 = ['K', 'Ka', 'X']; if (!Array.isArray(d?.鎖點) || !Array.isArray(d.地點)) throw new Error('格式不對');
  if (連?.示範) 做.斷();
  E.鎖點 = d.鎖點.filter(k => 好(k) && Number.isFinite(k.mhz) && (k.手動 || k.band !== 'K' || d.版 >= 3)); E.地點 = d.地點.filter(好);
  if (Array.isArray(d.頻率)) E.頻率 = d.頻率.filter(f => Number.isFinite(f?.mhz) && Number.isFinite(f.誤差) && Number.isFinite(f.次) && ['測速', '干擾'].includes(f.類) && ['我', '匯入'].includes(f.源) && 頻.includes(f.band));
  if (Array.isArray(d.紀錄)) E.紀錄 = 展紀錄(d.紀錄).filter(r => ['時', '秒', '峰'].every(k => Number.isFinite(r?.[k])) && [r.band, r.因 ?? ''].every(t => typeof t === 'string' && !/[<>&"]/.test(t))).slice(0, 紀錄上限);
  for (const k in 預設) if (!Object.entries(新預設).some(([v, a]) => a.includes(k) && !(d.版 >= v)) && typeof d.偏好?.[k] === typeof 預設[k]) E.偏好[k] = d.偏好[k];
  for (const k of ['原始設定', '原始設定R4']) if (!存.讀(k, null) && Number.isFinite(d[k]?.時) && Array.isArray(d[k].b) && d[k].b.length >= 200) 存.寫(k, d[k]);
  存偏好(); 存資料(); 畫();
}
async function 雲選() { // 選哪一天的備份。回傳有沒有還原
  const L = await 雲.清單(); if (!L.length) { 說('雲端還沒有備份'); return false; }
  const 日 = await 問('從雲端還原', '<p>會換掉這支手機現在的設定、誤報地點、自己加的點和紀錄。</p><div style="max-height:50vh;overflow:auto;display:grid;gap:8px">' + L.map(x => `<button class="鈕" value="${+x.at}">${日時(x.at)}${x.m && x.m !== 雲.機 ? '（另一支手機）' : ''}<br><small>誤報 ${+x.數[0]}、我的點 ${+x.數[1]}、紀錄 ${+x.數[2]}</small></button>`).join('') + '</div>', [['取消', '', '']]);
  if (!日) return false; 套用(await 雲.拿(+日)); 說('已還原'); return true;
}
async function 雲通(鑰) {
  雲.開通(鑰); 雲.等選 = true; // 先看雲端有沒有舊資料，不要讓空手機蓋過去
  try { const L = await 雲.清單(), 空 = !E.鎖點.length && !E.地點.length && !E.紀錄.length; if (空 && L.some(x => x.數.some(n => n))) await 雲選(); }
  catch (e) { 雲.錯 = e.message; if (/專用連結/.test(e.message)) { 雲.開通(''); 雲.等選 = false; 更新雲卡(); return 說(e.message); } }
  雲.等選 = false; const 好 = await 雲.傳(true, true); if (在 === '警報') 畫警報(); 說(好 ? '自動備份已開通，第一份備份好了' : 雲.空 ? '自動備份已開通，有資料就會開始備份' : '已開通，等有網路會自己備份');
}

// ---- 操作 ----
const 做 = {
  連() { if (!藍牙.可用()) return 問('這個瀏覽器不能連藍牙', '<p>iPhone 的 Safari 和 Chrome 都不支援。請到 App Store 裝免費的「Bluefy」，用它開這個網址。</p>', [['知道了', '主', '']]); if (!通.可以()) return 輸碼(); 開始(藍牙); },
  示範() { 開始(示範); },
  async 加人() {
    const 答 = 問('新增車友', '<input type="text" id="人名" maxlength="20" aria-label="車友名字" placeholder="名字" autocomplete="off">', [['取消', '', ''], ['新增', '主', '是']]), 格 = $('#人名');
    格.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); 框.close('是'); } }; if (await 答 !== '是') return; const n = 格.value.trim(); if (!n) return 說('要有名字');
    try { const { c } = await 雲.叫('/person-add', { n }); await 讀人(); await 給邀請({ n, c }); } catch (e) { 說(e.message); }
  },
  async 斷() { const 假 = 連?.示範, 令 = !假 && 已連() && E.放手(Date.now()); if (令) await Promise.race([送(令), new Promise(r => setTimeout(r, 800))]); /* 先讓 R8 恢復聲音再斷 */ 連?.斷(); if (假) { 收假(); 畫(); } },
  選單() { 選開 = !選開; 畫列(); },
  換版() { E.偏好.地圖 = !E.偏好.地圖; 存偏好(); 在 = '警報'; 頁.innerHTML = ''; 頁.scrollTop = 0; 畫(); },
  跟回() { 景?.回(); },
  收離() { 離 = null; 畫警報(); },
  async 連線選單() { if (況 === '未連線') return 做.連(); if (await 問(況, `<p class="小">${安(版本) || `${機名()}`}</p>`, [['關閉', '', ''], ['中斷連線', '險', '斷']]) === '斷') 做.斷(); },
  試音() { 解鎖聲音(); 唸(E.台詞({ t: '新', s: { band: 'K', mhz: 24137, dir: 'F', bars: 7 } }) || '語音測試', 1); },
  語音重設() { for (const k of Object.keys(預設)) if (/^(語|說|詞|延遲|提示音|超速)/.test(k)) E.偏好[k] = 預設[k]; 存偏好(); 畫(); 說('已恢復預設'); },
  只疑() { 只疑 = !只疑; 看幾筆 = 200; const y = 頁.scrollTop; 畫(); 頁.scrollTop = y; },
  多看() { const y = 頁.scrollTop; 看幾筆 += 200; 畫(); 頁.scrollTop = y; },
  async 清紀錄() { if (await 問('清除全部紀錄？', '<p>清掉就救不回來。</p>', [['取消', '', ''], ['清除', '險', '是']]) === '是') { E.紀錄 = []; 存.寫('紀錄', []); 畫(); } },
  看例() { 例開 = !例開; $('#圖例').hidden = !例開; $('.看例').setAttribute('aria-expanded', 例開); },
  往設() { $('.圖框 + .卡').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); },
  找我() {
    跟 = true; 開GPS();
    if (拒) return 問('手機沒有讓 Bluefy 定位', '<p>到 iPhone「設定 → 隱私權與安全性 → 定位服務 → Bluefy」，選「使用 App 期間」，並打開「精確位置」，再回來按一次。</p>', [['知道了', '主', '']]);
    if (!我) return 說('正在找你的位置，等幾秒');
    圖?.setView([我.lat, 我.lng], Math.max(圖.getZoom(), 15)); if (我.準 > 100) 說(`位置誤差約 ${Math.round(我.準)} 公尺，請打開 Bluefy 的「精確位置」`);
  },
  async 清鎖() { if (await 問('清除全部誤報地點？', `<p>只清這支手機裡的，${機名()} 裡的不會動。</p>`, [['取消', '', ''], ['清除', '險', '是']]) === '是') { E.鎖點 = []; 存資料(); 畫(); } },
  備份() { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([JSON.stringify(打包())], { type: 'application/json' })); a.href = u; a.download = 'R8中文版備份.json'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); },
  匯入() {
    const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
    i.onchange = async () => { try { 套用(JSON.parse(await i.files[0].text())); 說('已還原'); } catch (e) { console.log(e); 說('這不是 R8 中文版的備份檔'); } };
    i.click();
  },
  async 雲傳() { 說('備份中'); 說(await 雲.傳(true, true) ? '已備份到雲端' : 雲.錯 || 雲.空 && '這支手機還沒有資料，先不備份' || '正在備份，等一下'); },
  async 雲還原() { try { await 雲選(); } catch (e) { 說(e.message); } },
  async 雲開通() { if (await 問('貼上專用連結', '<textarea id="鑰文" rows="3" aria-label="專用連結"></textarea>', [['取消', '', ''], ['開通', '主', '是']]) !== '是') return; const 鑰 = 找鑰($('#鑰文').value.trim()); if (!鑰) return 說('這不是備份的專用連結'); await 雲通(鑰); },
  async 還原() {
    const 原 = 存.讀(原鍵(), null); if (!原 || 連?.示範) return 說(`要連上真的 ${機名()} 才能還原`); const B = Uint8Array.from(原.b);
    if (await 問(`還原 ${機名()} 設定？`, `<p>會把 ${機名()} 改回 ${new Date(原.時).toLocaleString('zh-TW')} 的樣子，過程約一兩分鐘，不要關機。</p>`, [['取消', '', ''], ['還原', '主', '是']]) !== '是') return;
    let 壞 = 0; for (const d of 還原順序(設定表)) { if (d.act) continue; const v = 讀設定(B, d), 今 = 讀設定(blob, d); if (v == null || 今 == null || v === 今) continue; 說(`還原中：${d.n}`); try { if (!await 寫設定(d, v)) 壞++; } catch { 壞++; } }
    說(壞 ? `還原完成，但有 ${壞} 項沒寫進去` : '已還原'); 更新設定頁();
  },
};
document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (例開 && !b && e.target.closest('#圖')) 做.看例(); // 點一下地圖就收起說明
  if (選開 && !e.target.closest('#選面 details') && b?.dataset.做 !== '選單') { 選開 = false; if (!b?.closest('#選面') && !b?.dataset.頁) 畫列(); }
  if (!b || b.closest('dialog')) return;
  const d = b.dataset;
  if (d.頁) { 看幾筆 = 200; 只疑 = false; 在 = d.頁; 頁.innerHTML = ''; 畫(); 頁.scrollTop = 0; }
  else if (d.做) 做[d.做]();
  else if (d.看 || d.看錄) { 看點 = d.看 ? E.行程?.靜地?.[+d.看] ?? null : E.紀錄.find(r => r.時 === +d.看錄 && r.mhz === +d.頻) ?? null; 在 = '地點'; 頁.innerHTML = ''; 畫(); 頁.scrollTop = 0; }
  else if (d.錯) { const y = 頁.scrollTop; E.學錯(d.錯); if (連?.示範) E.改過 = false; else 存資料(); 畫(); 頁.scrollTop = y; 說('已恢復，下次會叫，也不會再自動學'); }
  else if (d.人) 管人(人們[+d.人]);
  else if (d.刪地) { E.地點.splice(+d.刪地, 1); 存資料(); 畫(); }
  else if (d.報) { const r = E.紀錄.find(r => r.時 === +d.時 && r.mhz === +d.頻); if (r) { const y = 頁.scrollTop; E.回報(r, d.報); 存資料(); 畫(); 頁.scrollTop = y; } }
  else if (d.刪鎖) { const y = 頁.scrollTop; E.鎖點 = E.鎖點.filter(k => String(k.id) !== d.刪鎖); 存資料(); 畫(); 頁.scrollTop = y; }
  else if (d.清) { e.preventDefault(); const x = 設定表.find(x => x.w === +d.清); if (await 問(`${x.n}？`, `<p>這會直接改 ${機名()} 機器，執行後不能復原。</p>`, [['取消', '', ''], [x.n, '險', '是']]) === '是') { await 寫設定(x, 1); 說(`已送出，請看 ${機名()} 畫面確認`); } }
});
document.addEventListener('input', e => { if (e.target.id === '搜') { 搜 = e.target.value; 更新設定頁(); } });
document.addEventListener('change', async e => {
  const t = e.target, { 偏, 設 } = t.dataset;
  if (偏) {
    let v = t.type === 'checkbox' ? t.checked : t.type === 'number' ? Math.min(+t.max, Math.max(+t.min, +t.value)) : t.value.trim() || 預設[偏];
    if (t.type === 'number') { if (t.value === '' || Number.isNaN(v)) v = 預設[偏]; t.value = v; }
    E.偏好[偏] = v; 存偏好(); if (['公制', '語音Ka', '雷射', '畫紀錄', '固定', '移動', '紅燈'].includes(偏)) { const y = 頁.scrollTop; 畫(); 頁.scrollTop = y; }
  } else if (設) {
    const d = 設定表.find(d => d.w === +設), v = t.type === 'checkbox' ? +t.checked : t.value === '' ? NaN : +t.value;
    t.blur();
    try { const 好 = await 寫設定(d, v); 說(好 ? `${d.n}：已寫進 ${機名()}` : `${d.n}：${機名()} 沒有改成功，已顯示回原本的值`); } catch (x) { 說(x instanceof RangeError ? '數字超出可以設定的範圍' : '沒有寫進去，請再試一次'); }
    if (在 === '設定') 更新設定頁(); else if (在 === '警報') 畫警報();
  }
});
document.addEventListener('toggle', e => { const k = e.target.dataset?.組; if (k) e.target.open ? 開著.add(k) : 開著.delete(k); }, true);
setInterval(() => 雲.傳(), 30e3); addEventListener('online', () => 雲.傳(true));
window.addEventListener('pagehide', () => { if (E.改過) 存資料(); });
// 網頁沒有佔滿整個螢幕（Bluefy）就換成跟它上下兩塊一樣的底色
function 看內縮() {
  const 根 = document.documentElement; 根.classList.toggle('內縮', Math.max(screen.width, screen.height) - Math.max(innerWidth, innerHeight) > 40);
  const d = document.createElement('div'); d.style.cssText = 'position:absolute;visibility:hidden;height:100dvh'; document.body.append(d); const 少 = innerHeight - d.offsetHeight; d.remove();
  if (少 > 0 && 少 <= 40) 根.style.setProperty('--高', innerHeight + 'px'); else 根.style.removeProperty('--高'); // 差太多可能是網址列，不要蓋過去
}
addEventListener('resize', 看內縮); 看內縮();
頁.addEventListener('scroll', () => 頁.style.setProperty('--淡', Math.min(1, Math.max(0, 頁.scrollTop / 36))), { passive: true }); // 頭頂淡出

// ---- 自動更新 ----
// 網站讓手機把舊檔留 10 分鐘，所以自己問版本；不同就把每個檔重抓再重開。同一版只試一次，開車連線中不重開
async function 看新版() {
  try {
    const 新 = (await (await fetch('版本.json', { cache: 'no-store' })).json()).版;
    if (!新 || 新 === 網頁版 || sessionStorage.getItem('r8.試過') === 新) return;
    const r = await Promise.all(['./', '樣式.css', '程式.js', '核心.js', '連線.js', '設定表.js', '測速點.js', '執法點.js', '車友點.js', '點圖.js', '頻率表.js', '區間表.js', '不靜區.js', '噪音點.js', '測速路.js', '語音隊.js', '雲備份.js', '通行.js', '景.js', '車標.webp', 'R8機.webp', '地圖/maplibre-gl.css'].map(f => fetch(f, { cache: 'reload' })));
    if (!r.every(x => x.ok)) return;
    await Promise.all(r.map(x => x.arrayBuffer()));
    if (連) return 說('有新版，下次打開會更新');
    sessionStorage.setItem('r8.試過', 新); location.reload();
  } catch (e) { console.log('沒辦法看新版', e); } // 沒網路就照用手上的
}
看新版(); 通.複查();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
畫();
if (new URLSearchParams(location.search).has('demo')) 開始(示範);
{ const 鑰 = 找鑰(location.hash); if (鑰) { history.replaceState(null, '', location.pathname + location.search); if (鑰 !== 雲.鑰) 雲通(鑰); } }
if (斷於) setTimeout(() => 斷於 && 唸(`${機名()} 剛剛斷了，請重新連接`, 3), 800);
window.__r8 = { E, 提(g, 對向) { 提示們 = [{ g, 對向, 到: Date.now() + 1e6 }]; }, 雲, 通, 打包, 套用, 收, 藍牙, get 圖() { return 圖; }, get 我點() { return 我點; }, get 景() { return 景; }, 景走, get blob() { return blob; } }; // 測試用
