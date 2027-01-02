// 三種來源：網頁藍牙（Bluefy）、示範模式。介面一樣：{送(指令), 讀設定(), 斷()}，資料從 收(種類, bytes) 進來
import { UUID } from './核心.js';
const 等 = ms => new Promise(r => setTimeout(r, ms));
const 文 = s => new TextEncoder().encode(s);

// 後面帶 NZ／EU／IL 的是外銷版，照同機型處理。藍牙名稱 R4W@9A、版本 R4W/143/… → R4w。R4、R8 系列的藍牙協定一樣；R4 沒有方向、強度只有 5 格
export const 認型 = s => { const m = /^(R[48])(W?)(?:NZ|EU|IL)?(?=[@/]|$)/i.exec((s || '').trim()); return m ? m[1].toUpperCase() + m[2].toLowerCase() : ''; };

export class 藍牙 {
  constructor(收, 狀況) { this.收 = 收; this.狀況 = 狀況; this.隊 = Promise.resolve(); this.要連 = false; }
  static 可用() { return !!navigator.bluetooth?.requestDevice; }
  排(f) { const p = this.隊.then(() => { let t; return Promise.race([f(), new Promise((_, x) => t = setTimeout(() => x(new Error('等太久沒回應')), 8000))]).finally(() => clearTimeout(t)); }); // 一件卡死不能拖住後面的
    this.隊 = p.catch(() => {}); return p; } // 藍牙一次只能做一件事
  async 選() {
    this.dev = await navigator.bluetooth.requestDevice({ filters: [{ namePrefix: 'R8' }, { namePrefix: 'R4' }], optionalServices: [UUID.data, UUID.cmd, '0000180a-0000-1000-8000-00805f9b34fb'] });
    this.型號 = 認型(this.dev.name);
    this.dev.addEventListener('gattserverdisconnected', () => this.斷了());
    this.要連 = true; await this.連();
  }
  static 期限 = 45000; // 等使用者按配對、R8 完成綁定的時間
  async 連() {
    if (this.連中) return; this.連中 = true; const 止 = Date.now() + 藍牙.期限 * (this.型號.startsWith('R4') ? 2 : 1); /* R4 重開後可能要 90 秒才肯接 */ let 次 = 0;
    try {
      for (;;) { // 還沒配對好時讀寫會被 R8 拒絕、甚至斷線；不要馬上放棄，等一下再從頭來
        try { await this.一輪(); return; }
        catch (e) {
          this.錯 = `${this.步名}：${e?.name || ''} ${e?.message || e}`; console.log('第', ++次, '次', this.錯);
          if (!this.要連) throw e;
          if (Date.now() > 止) { try { this.dev.gatt.disconnect(); } catch {} throw e; }
          this.狀況('配對中'); await 等(1500);
        }
      }
    } finally { this.連中 = false; }
  }
  步(名, f, ms = 15000) { this.步名 = 名; let t; return Promise.race([f(), new Promise((_, x) => t = setTimeout(() => x(new Error('等太久沒回應')), ms))]).finally(() => clearTimeout(t)); }
  async 一輪() {
    const g = this.dev.gatt;
    if (!g.connected) { this.狀況('連線中'); await this.步('連接', () => g.connect()); await 等(500); }
    const d = await this.步('找資料服務', () => g.getPrimaryService(UUID.data));
    const 拿 = async (svc, 名) => {
      const ch = await this.步('找' + 名, () => svc.getCharacteristic(UUID[名]));
      if (!ch._聽) { ch._聽 = true; ch.addEventListener('characteristicvaluechanged', e => { const v = e.target.value; if (!v) return; if (名 === '狀態') this.狀態時 = Date.now(); this.收(名, new Uint8Array(v.buffer, v.byteOffset, v.byteLength).slice()); }); }
      return ch;
    };
    const 警 = await 拿(d, '警報');
    await this.步('讀警報', () => 警.readValue(), 30000); // 第一次讀會讓 iPhone 跳出配對視窗
    const c = await this.步('找指令服務', () => g.getPrimaryService(UUID.cmd));
    const 回 = await 拿(c, '回覆'); await this.步('訂閱回覆', () => 回.startNotifications()); // 先訂回覆，不然收不到答覆
    this.指令ch = await this.步('找指令', () => c.getCharacteristic(UUID.指令));
    await this.步('訂閱警報', () => 警.startNotifications());
    this.狀態ch = await 拿(d, '狀態'); this.設定ch = await 拿(d, '設定');
    for (const [名, ch] of [['狀態', this.狀態ch], ['設定', this.設定ch]]) try { await this.步('訂閱' + 名, () => ch.startNotifications()); } catch (e) { console.log('訂閱不了，改用讀的', 名, e); }
    let 版本 = '';
    try { const i = await this.步('版本', () => g.getPrimaryService('0000180a-0000-1000-8000-00805f9b34fb'), 5000), v = await this.步('版本', async () => (await i.getCharacteristic('00002a28-0000-1000-8000-00805f9b34fb')).readValue(), 5000); 版本 = new TextDecoder().decode(v).replace(/\0/g, ''); } catch {}
    this.型號 = 認型(版本) || this.型號;
    await this.步('讀設定', () => this.設定ch.readValue());
    if (!this.要連) { g.disconnect(); throw new Error('已取消'); }
    this.狀況('已連線', 版本);
    clearInterval(this.輪); this.狀態時 = Date.now();
    this.輪 = setInterval(() => { if (Date.now() - this.狀態時 > 3000) this.排(() => this.狀態ch.readValue()).catch(() => {}); }, 1500); // 有些 R8 不主動送狀態
  }
  async 斷了() {
    clearInterval(this.輪); if (this.連中 || this.重連中) return; this.重連中 = true;
    this.狀況(this.要連 ? '重新連線中' : '未連線');
    try { while (this.要連 && !this.dev.gatt.connected) { await 等(3000); if (!this.要連) break; try { await this.連(); } catch { this.狀況('重新連線中'); } } }
    finally { this.重連中 = false; }
  }
  重來() { if (!this.要連 || this.連中 || this.重連中) return; try { this.dev.gatt.disconnect(); } catch {} this.斷了(); } // 藍牙說還連著、但資料早就停了
  讀設定() { return this.排(() => this.設定ch.readValue()); } // 讀到的值也會觸發 characteristicvaluechanged
  送(s) { const b = 文(s), c = this.指令ch; return this.排(() => c.writeValueWithoutResponse ? c.writeValueWithoutResponse(b) : c.writeValue(b)); }
  斷() { this.要連 = false; try { this.dev?.gatt.disconnect(); } catch {} this.狀況('未連線'); }
}

// 示範：假的 R8，照實機格式吐資料
export class 示範 {
  constructor(收, 狀況) { this.收 = 收; this.狀況 = 狀況; this.示範 = true; }
  async 選() {
    const b = this.b = new Uint8Array(240).fill(0);
    b.fill(255, 20, 28); b.fill(255, 139, 141); b.fill(255, 189, 192); b.fill(255, 104, 118); b.fill(255, 198, 228); b[35] = b[36] = 255;
    Object.entries({ 0: 1, 1: 3, 2: 4, 3: 4, 4: 7, 5: 50, 7: 1, 8: 1, 10: 1, 16: 1, 17: 1, 18: 1, 29: 1, 32: 1, 33: 1, 34: 1, 48: 1, 50: 1, 52: 1, 64: 2, 65: 1, 66: 1, 68: 1, 77: 1, 78: 2, 87: 40, 91: 20, 101: 4, 102: 5, 121: 1, 122: 1, 124: 1, 125: 1, 196: 4 }).forEach(([k, v]) => b[k] = v);
    for (let k = 0; k < 10; k++) { const o = k < 8 ? 141 + 6 * k : 228 + 6 * (k - 8), f = k < 8 ? 24150 : 34700; b.set([0, 2, f >> 8, f & 255, f >> 8, f & 255], o); }
    this.狀況('示範模式', 'R8/145/113/126/107/20261110/999/124/113'); this.讀設定(); this.t = +new URLSearchParams(location.search).get('demo') || 0; this.靜 = 0;
    this.輪 = setInterval(() => this.拍(), 500);
  }
  拍() {
    const t = (this.t += 0.5) % 64, seg = [], 山 = (a, b, m) => t < a || t > b ? 0 : Math.max(1, Math.round(m * Math.sin(Math.PI * (t - a) / (b - a))));
    const 加 = (band, n, f, dir) => { if (n) seg.push(`1,00,${band},${n},${n * 22 + (this.t * 2 % 7 | 0)},${f},${dir},${this.靜 || 1}`); };
    if (t >= 52 && t < 56) seg.push(`1,01,LASER,8,0,2,0,${this.靜 || 1}`);
    加('KA', 山(20, 40, 8), '34.7120', t < 31 ? 'F' : t < 33 ? 'S' : 'R'); 加('K', 山(3, 28, 4), '24.1480', t < 18 ? 'F' : 'R'); 加('X', 山(24, 34, 2), '10.5250', 'F');
    if (!seg.length) this.靜 = 0;
    while (seg.length < 4) seg.push('0');
    this.收('警報', 文(seg.join('&')));
    if (this.t % 1 === 0) this.收('狀態', 文(`13.${8 + this.t % 2}&0&NE,${62 + Math.round(8 * Math.sin(this.t / 9))},85,C&0&12&N&D`));
  }
  async 讀設定() { this.收('設定', this.b.slice()); }
  async 送(s) {
    await 等(40); this.收('回覆', 文('RDrespACK'));
    let m = s.match(/^BTreqMUTE:(\d)/); if (m) { this.靜 = m[1] === '1' ? 2 : 0; this.收('回覆', 文(`RDrptMUTE:${m[1]}=1`)); }
    m = s.match(/^BTreqMMEM:(\d),(\d+)/); if (m) this.收('回覆', 文(`RDrptMMEM:${m[1]}=1,${m[2]}`));
    m = s.match(/^BTreqSETC:(\d+)=(\d+)/);
    if (m) { const { 設定表 } = await import('./設定表.js'), d = 設定表.find(x => x.w === +m[1]), v = +m[2]; if (!d.act) { if (d.hz) { this.b[d.r] = v >> 8; this.b[d.r + 1] = v & 255; } else this.b[d.r] = v; } this.讀設定(); this.收('回覆', 文('RDrptSETC:1')); }
  }
  斷() { clearInterval(this.輪); this.狀況('未連線'); }
}
