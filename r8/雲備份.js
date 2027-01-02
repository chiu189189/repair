// 自動備份到自己的雲端（備份後台/）。鑰匙只在開通過的手機裡，不寫在網頁
export const 後台 = globalThis.location?.hostname.endsWith('.pages.dev') ? '/api' : 'https://chiu189-r8.chiu189-price.workers.dev'; // 車友網址由 網站/_worker.js 轉過去；自己的 chiu189.com.tw/r8 直接連
export const 找鑰 = 文 => String(文).match(/(?:^|[#&]b=)([0-9a-f]{32})(?:&|$)/)?.[1] ?? '';
const 隔 = 10 * 60e3, 急隔 = 20e3;
export class 雲備份 {
  constructor({ 讀, 寫, 包, 變 = () => {}, 抓 = (...a) => fetch(...a), 鐘 = () => Date.now() }) { Object.assign(this, { 讀, 寫, 包, 變, 抓, 鐘 }); this.鑰 = 讀('雲鑰', ''); this.機 = 讀('雲機', ''); if (!this.機) 寫('雲機', this.機 = [...crypto.getRandomValues(new Uint8Array(4))].map(x => x.toString(16).padStart(2, '0')).join('')); this.號 = 0; this.試 = -1e12; this.錯 = ''; }
  髒() { this.號++; if (!this.有髒) { this.有髒 = true; this.寫('雲髒', true); } }
  get 要傳() { return this.有髒 ??= this.讀('雲髒', true); } // 沒記錄過＝還沒備份過
  get 上次() { return this.讀('雲時', 0); }
  開通(鑰) { this.鑰 = 鑰; this.寫('雲鑰', 鑰); this.錯 = ''; this.試 = -1e12; }
  async 叫(路, b = {}) {
    let r; try { r = await this.抓(後台 + 路, { method: 'POST', body: JSON.stringify({ k: this.鑰, ...b }), signal: AbortSignal.timeout(20000) }); } catch { throw new Error('沒有網路或雲端沒回應'); }
    if (!r.ok) throw new Error(r.status === 403 ? '專用連結不對或已換新' : r.status === 413 ? '資料太大' : `雲端錯誤 ${r.status}`);
    return r.json();
  }
  // 平常 10 分鐘最多傳一次；急＝斷線、離開畫面時；手動＝你按的，沒變也傳
  async 傳(急 = false, 手動 = false) {
    const now = this.鐘(); if (!this.鑰 || this.等選 || this.傳中 || (!手動 && (!this.要傳 || now - this.試 < (急 ? 急隔 : 隔)))) return false;
    this.傳中 = true; this.試 = now; const 號 = this.號;
    try { const { at, blank } = await this.叫('/put', { m: this.機, d: this.包() }); this.錯 = ''; this.空 = !!blank; if (!blank) this.寫('雲時', at); if (號 === this.號) { this.有髒 = false; this.寫('雲髒', false); } return !blank; }
    catch (e) { this.錯 = e.message; return false; } finally { this.傳中 = false; this.變(); }
  }
  async 清單() { return (await this.叫('/list')).list.map(x => ({ ...x, 數: JSON.parse(x.info) })); }
  async 拿(at) { return (await this.叫('/get', { at })).d; }
  幾天沒備() { return this.鑰 && this.要傳 && this.上次 ? Math.floor((this.鐘() - this.上次) / 864e5) : 0; }
}
