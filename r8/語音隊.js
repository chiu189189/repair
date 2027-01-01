// 語音排隊：決定誰可以打斷誰。自己不播，用 播(文字, 唸完) 和 停()，方便測試
// 級：3 最急（雷射、資料中斷）｜2 測速提醒（固定點、區間）｜1 雷達訊號｜0 其他
export class 語音隊 {
  constructor(播, 停) { this.播 = 播; this.停 = 停; this.隊 = []; this.正 = null; }
  加(詞, 級 = 0, 現在 = Date.now()) { // 詞可以是函式，輪到才算（距離會變）；算出空字串就不唸
    const x = { 詞: typeof 詞 === 'function' ? 詞 : () => 詞, 級, 時: 現在 }, 正 = this.正;
    if (級 === 1) this.隊 = this.隊.filter(y => y.級 !== 1); // 雷達訊號只留最新的
    const 可切 = 正 && (級 === 3 || (級 === 2 && 正.級 === 0) || (級 === 1 && (正.級 < 2 || (正.級 === 2 && !正.補)))); // 測速提醒最多被雷達切一次
    this.隊.push(x);
    if (!正) return this.下一個(現在);
    if (!可切) return;
    if (正.級 === 2) this.隊.push({ ...正, 補: true });
    this.正 = null; this.停(); this.下一個(現在, x);
  }
  下一個(現在 = Date.now(), 先 = null) {
    while (!this.正 && this.隊.length) {
      const x = 先 ?? this.隊.reduce((a, b) => b.級 > a.級 ? b : a); 先 = null;
      this.隊.splice(this.隊.indexOf(x), 1);
      if (現在 - x.時 > (x.級 === 1 ? 5000 : 20000)) continue; // 排太久的就過時了
      const 文 = x.詞(); if (!文) continue;
      this.正 = x; this.播(文, () => { if (this.正 === x) { this.正 = null; this.下一個(); } });
    }
  }
}
