// 車友通行碼：連 R8 前要有。自己的手機有備份鑰匙，不用。停用只擋下次連接，開車中不會斷
import { 後台 } from './雲備份.js';
const 天 = 864e5, 免網 = 14 * 天; // 最久 14 天沒跟雲端確認過還能用
export const 找碼 = 文 => { const 大 = String(文).toUpperCase(), m = 大.match(/(?<![A-Z0-9])[A-Z2-9]{4}-[A-Z2-9]{4}(?![A-Z0-9])/); if (m) return m[0]; const 淨 = 大.replace(/[^A-Z0-9]/g, ''); return /^[A-Z2-9]{8}$/.test(淨) ? 淨.slice(0, 4) + '-' + 淨.slice(4) : ''; };
export const 擋因 = { off: '這組通行碼已經停用', full: '這組通行碼已經在 2 支手機用過，換手機請跟給你的人說', none: '通行碼不對', 久: '超過 14 天沒有連網確認，請先連上網路' };
export class 通行證 {
  constructor({ 讀, 寫, 機, 有鑰, 抓 = (...a) => fetch(...a), 鐘 = () => Date.now() }) { Object.assign(this, { 讀, 寫, 機, 有鑰, 抓, 鐘 }); }
  get 證() { return this.讀('通行', null); }
  可以() { const z = this.證; return !!this.有鑰() || !!z?.碼 && !z.擋 && this.鐘() - z.時 < 免網; }
  get 因() { const z = this.證; return z?.擋 ? 擋因[z.擋] : z?.碼 && !this.可以() ? 擋因.久 : ''; }
  async 問(碼) { // 只有雲端明確說不行才算不行；沒網路、雲端壞掉都回空字串
    try { const r = await this.抓(後台 + '/pass', { method: 'POST', body: JSON.stringify({ c: 碼, m: this.機 }), signal: AbortSignal.timeout(15000) }), { pass } = await r.json(); return r.ok && pass === 'ok' ? 'ok' : ['off', 'full', 'none'].includes(pass) ? pass : ''; } catch { return ''; }
  }
  async 開通(碼) { const 答 = await this.問(碼); if (答 === 'ok') this.寫('通行', { 碼, 時: this.鐘() }); return 答; }
  async 複查() { const z = this.證; if (this.有鑰() || !z?.碼) return; const 答 = await this.問(z.碼); if (答) this.寫('通行', 答 === 'ok' ? { 碼: z.碼, 時: this.鐘() } : { ...z, 擋: 答 }); }
}
