// 手機檢測：項目、報告編碼、前後對照（不碰畫面，測試可以直接載入）
(() => {
const HOME = ["iPhone 7", "iPhone 7 Plus", "iPhone 8", "iPhone 8 Plus", "iPhone SE 2", "iPhone SE 3"];
// 順序就是報告編碼的順序：只能往後加，不能插隊或刪掉，不然舊的報告連結會對錯項目
const ITEMS = [
  { id: "touch", n: "觸控", t: "用手指把每一格滑成綠色，角落也要滑到。", tip: "網址列和時間那兩塊，網頁碰不到。回主畫面按住一個 App 圖示拖過去，中途沒掉下來就是正常。" },
  { id: "disp", n: "螢幕", t: "會依序出現白、紅、綠、藍、黑，點一下換下一色。看看有沒有亮點、線條、黑塊或變色。", tip: "先把亮度調到最亮，再到「設定」的「螢幕顯示與亮度」關掉「原彩顯示」和「夜覽」，顏色才準。" },
  { id: "rear", n: "後鏡頭", t: "對著近的和遠的東西各拍一下，看會不會對焦、有沒有黑點或晃動。" },
  { id: "front", n: "前鏡頭", t: "看看畫面清不清楚，有沒有黑點或霧霧的。" },
  { id: "mic", n: "麥克風", t: "按下錄音，說「一二三四五」，錄 3 秒後會放出來給你聽。" },
  { id: "spk", n: "喇叭", t: "把音量調大再播放。聽聽看有沒有沙沙聲、破音或太小聲。" },
  { id: "ear", n: "聽筒", t: "音量先調到一半，按播放，用手指蓋住手機底部的喇叭，耳朵靠近最上面的聽筒，要聽得到嗶嗶聲。" },
  { id: "tilt", n: "轉動", t: "把手機往左、右、前、後各傾斜一次，四個點都要變綠。" },
  { id: "keys", n: "側邊按鍵", t: "按音量大、音量小、電源鍵，有靜音鍵的也撥一下，每顆都要有反應。", shop: "在 Mac 的「CHIU189 驗機」測過了？再掃一次那邊的 QR，這項就會自動打勾，前面測的都還在。", hand: 1 },
  { id: "port", n: "充電孔", t: "插上充電線，看有沒有出現充電符號，再輕輕動一下接頭，看會不會斷掉。", shop: "先在 Mac 的「CHIU189 驗機」插線讀過，當時有在充電，這項就會自動打勾。", hand: 1 },
  { id: "battery", n: "電池", t: "到「設定」的「電池」裡找「電池健康度」，把最大容量填進來。" },
  { id: "face", n: "臉部解鎖", t: "把手機鎖起來，再用臉解鎖一次。", steps: ["按電源鍵鎖住手機。", "看著手機，用臉解鎖。", "回到這一頁，解得開按「正常」，解不開按「有問題」。"], tip: "沒設定過臉部的話，到「設定」的「Face ID 與密碼」設定一次，設得起來就算正常。出現「Face ID 無法使用」就按「有問題」。", shop: "客人設定過臉部，要請本人用自己的臉解鎖，不要幫他重置。用你的臉設定的，測完記得按「重置 Face ID」刪掉。", hand: 1 },
  { id: "vibe", n: "震動", t: "點幾下這個開關，手指要感覺到輕輕的震動。網頁只能震這麼小力。", tip: "沒感覺，或想試大力的：到「設定」的「音效與觸覺回饋」，點「鈴聲」那一區的「觸覺回饋」，選一種震動，手機就會用來電的力道震。舊版 iOS 要先點進「鈴聲」才看得到。先記住原本選哪一種，測完選回去。" },
  { id: "signal", n: "訊號", t: "關掉 Wi-Fi，看右上角有沒有電信訊號，再開一個網頁試試。沒插 SIM 卡就先跳過。", hand: 1 },
  { id: "body", n: "外觀", t: "看螢幕玻璃、背蓋和邊框，有沒有裂痕、凹陷或翹起。有的話選「有問題」，把位置寫下來。", hand: 1 },
  { id: "multi", n: "多點觸控", t: "三根手指同時按住上面的畫面，每根手指下面都要出現圓點。" },
  { id: "gyro", n: "陀螺儀", t: "拿穩手機，快速左右轉動手腕幾下，測到就自動下一項。" },
  { id: "compass", n: "電子羅盤", t: "手機放平，人原地慢慢轉一圈，八個點都要變綠。離磁鐵和車子遠一點。" },
  { id: "gps", n: "定位", t: "看手機抓不抓得到位置。跳出詢問按「允許」，位置不會存下來。" },
  { id: "net", n: "網路", t: "看手機能不能連上網路。" },
  { id: "call", n: "通話", t: "打一通電話給朋友，兩邊都要聽得清楚。沒插 SIM 卡就先跳過。", hand: 1 },
  { id: "bt", n: "藍牙", t: "打開藍牙設定，看找不找得到旁邊的耳機、喇叭或另一支手機。", hand: 1 },
  { id: "nfc", n: "NFC", t: "打開「捷徑」App，按「自動化」，新增一個並選「NFC」，按「掃描」，拿悠遊卡靠近手機頂端。跳出命名視窗就是正常，不用存。", hand: 1, acc: "卡片" },
  { id: "qi", n: "無線充電", t: "放到無線充電盤上，要出現充電符號。有裝磁吸殼或厚殼先拿掉。", hand: 1, acc: "充電盤" },
  { id: "prox", n: "接近感測器", t: "打一通電話，用手蓋住螢幕最上面，螢幕要變黑；手拿開，螢幕要亮回來。", hand: 1 },
  { id: "torch", n: "手電筒", t: "從控制中心打開手電筒，看背面的燈亮不亮，亮度有沒有忽明忽暗。", hand: 1 },
  { id: "hp", n: "耳機", t: "接上耳機再按播放，左耳和右耳會輪流響，兩邊都要聽得到。", acc: "耳機" },
];
// 一路帶到底的順序：手機自己測得完的放前面，要動手的放後面
const ORDER = ["net", "spk", "mic", "rear", "front", "gps", "tilt", "gyro", "compass", "touch", "multi", "disp", "vibe", "keys", "face", "ear", "torch", "signal", "call", "prox", "bt", "port", "qi", "hp", "nfc", "battery", "body"];
const CAT = [["螢幕、按鍵、外觀", ["touch", "multi", "disp", "keys", "body"]], ["相機、聲音、震動", ["rear", "front", "torch", "mic", "spk", "ear", "hp", "vibe"]], ["感應、臉部", ["tilt", "gyro", "compass", "prox", "face"]], ["連線、電力", ["signal", "net", "gps", "call", "bt", "nfc", "qi", "port", "battery"]]];
// iPhone 7 系列沒有無線充電
const itemsOf = (model) => ITEMS.filter((i) => !(i.id === "qi" && /^iPhone 7( Plus)?$/.test(model)));
// 快速版（店裡收機用）：只帶最常出問題、最容易吵的幾項；插線讀到的或已經測過的也算進來
const QUICK = ["touch", "disp", "rear", "front", "mic", "spk", "keys", "port", "face"];
const scopeOf = (r) => itemsOf(r.model || "").filter((i) => !r.quick || QUICK.includes(i.id) || r.res[i.id]);
// 舊報告還留著用途，新的一律 self，不再讓人選
const USE = { self: "自己檢測", in: "維修收機", out: "維修交機", buy: "回收估價", sell: "二手機出售" };
const isIPhone = (m) => /^iPhone /.test(m);
const itemOf = (id, model) => { const x = ITEMS.find((i) => i.id === id);
  if (id === "face" && HOME.includes(model)) return { ...x, n: "指紋解鎖", t: "把手機鎖起來，再用指紋解鎖一次。", steps: ["按電源鍵鎖住手機。", "手指放在 Home 鍵上解鎖。", x.steps[2]], tip: "沒設定過指紋的話，到「設定」的「Touch ID 與密碼」加一個指紋，加得進去就算正常。加不進去就按「有問題」。", shop: "客人設定過指紋，要請本人用自己的手指解鎖。用你的手指設定的，測完記得刪掉。" };
  if (id === "face" && !isIPhone(model)) return { ...x, n: "指紋或臉部解鎖", t: "把手機鎖起來，再用指紋或臉解鎖一次。", steps: null, tip: "", shop: "" };
  if (id === "battery" && !isIPhone(model)) return { ...x, t: "Android 不一定查得到電池健康度。查得到就填，查不到就看掉電快不快、背蓋有沒有鼓起來。" };
  if (id === "ear" && !isIPhone(model)) return { ...x, t: x.t + "有些 Android 的聽筒不會跟著播，聽不到就打一通電話再確認。" };
  if (id === "vibe" && !isIPhone(model)) return { ...x, t: "按下面的按鈕，手機應該會震動。", tip: "" };
  if (id === "port" && !isIPhone(model)) return { ...x, t: "插上充電線，手機偵測到有在充電就會自動打勾。", shop: "" };
  if (id === "touch" && !isIPhone(model)) return { ...x, tip: "" };
  if (id === "disp" && !isIPhone(model)) return { ...x, t: "會依序出現白、紅、綠、藍、黑，點一下換下一色。看看有沒有亮點、線條、黑塊或變色。", tip: "先把亮度調到最亮，關掉護眼模式，顏色才準。" };
  if (id === "nfc" && !isIPhone(model)) return { ...x, t: "到設定打開 NFC，拿悠遊卡靠近手機背面，要有聲音、震動或跳出畫面。" };
  return x; };

// 結果 res[id] = { s: 1 正常 / 0 有問題, note, v 電池% }；沒有就是未測
const word = (r, id) => !r ? "未測" : id === "battery" && r.v ? r.v + "%" : r.s ? "正常" : "有問題";
const cls = (r) => !r ? "no" : r.s ? "ok" : "bad";
const count = (res, model, quick) => { const a = scopeOf({ res, model, quick }).map((i) => res[i.id]); return { ok: a.filter((r) => r && r.s).length, bad: a.filter((r) => r && !r.s).length, no: a.filter((r) => !r).length }; };
const summary = (res, model, quick) => { const c = count(res, model, quick); if (!c.ok && !c.bad) return "還沒開始測"; return (c.bad ? c.bad + " 項有問題" : "測過的都正常") + (c.no ? "，" + c.no + " 項未測" : ""); };

// 插線讀到的機身資料。順序要跟 讀手機/read.py 的 shape() 一樣，只能往後加
const DEV = ["cap", "ios", "cyc", "dc", "nc", "mn", "sn", "im", "im2", "act", "fmi", "at", "chg", "keys", "pearl", "bb", "sim", "rst", "rstd"];
const unpackDev = (a) => { if (!Array.isArray(a)) throw Error("機身資料不對"); const s = (v, re) => (re.test(v || "") ? String(v) : ""), n = (v, max) => (Number.isInteger(v) && v >= 0 && v < max ? v : null);
  return { cap: s(a[0], /^\d{1,4}[GT]B$/), ios: s(a[1], /^[\d.]{1,12}$/), cyc: n(a[2], 1e5), dc: n(a[3], 1e5), nc: n(a[4], 1e5), mn: s(a[5], /^[\w/]{1,12}$/), sn: s(a[6], /^\w{6,20}$/), im: s(a[7], /^(末四碼 )?\d{4,16}$/), im2: s(a[8], /^\d{14,16}$/), act: n(a[9], 2), fmi: n(a[10], 2), at: n(a[11], 8e15) || 0, chg: n(a[12], 2), keys: s(a[13], /^(ok|[a-z]+(,[a-z]+)*)$/), pearl: n(a[14], 3), bb: n(a[15], 3), sim: n(a[16], 2), rst: n(a[17], 1e4), rstd: n(a[18], 21e7) }; };
// tk＝回傳通行證（讀手機/回傳.py 發的），只能寫自己那一筆
const TK = /^[0-9a-f]{6,16}\.[0-9a-z]{5,9}\.[\w-]{16}$/;
const encodeDev = (model, a, tk) => b64(JSON.stringify([1, model, a, ...(tk ? [tk] : [])]));
// 每款有哪些鍵（插線測按鍵用）。mute＝撥動式靜音鍵，還沒拿舊機對過訊號，要人看
const KEYN = { up: "音量大", down: "音量小", power: "電源鍵", action: "動作按鈕", camera: "相機控制", home: "Home 鍵", mute: "靜音鍵" };
const keysOf = (m) => { const n = +(m.match(/^iPhone (\d+)/) || [])[1] || 0; return ["up", "down", "power", n >= 16 || /^iPhone 15 Pro/.test(m) ? "action" : "mute", ...(n >= 16 && !/^iPhone 1[67]e$/.test(m) ? ["camera"] : []), ...(HOME.includes(m) ? ["home"] : [])]; };
const packDev = (d) => DEV.map((k) => d[k]);
// 零件狀態只拿好機對過，壞機會變怎樣還不知道：只能說「有回應」，不能直接記正常
const PART = { face: ["pearl", "臉部零件"], signal: ["bb", "訊號零件"] };
const partSay = (d, id) => { const v = d && PART[id] ? d[PART[id][0]] : null; if (v == null) return ""; return (v === 1 ? "有回應，好壞要手動測" : v === 0 ? "讀到的跟好機不一樣，要仔細測" : "沒回應，要仔細測") + (id === "signal" && d.sim != null ? (d.sim ? "，有插 SIM 卡" : "，沒插 SIM 卡") : ""); };
const ymd = (n) => { const m = String(n || "").match(/^(\d{4})(\d\d)(\d\d)$/); return m ? `${m[1]}/${+m[2]}/${+m[3]}` : ""; };
const resets = (d) => (d.bb == null ? "" : d.rst == null ? "讀不到" : d.rst ? `${d.rst} 次${ymd(d.rstd) ? "，最近 " + ymd(d.rstd) : ""}` : "手機裡沒有紀錄");
// 給客人的版本：拿掉序號、啟用、尋找、零件狀態和重開機紀錄，IMEI 只留末四碼
const publicDev = (d) => ({ ...d, mn: "", sn: "", im: d.im ? "末四碼 " + d.im.slice(-4) : "", im2: "", act: null, fmi: null, pearl: null, bb: null, sim: null, rst: null, rstd: null });
// 自動測的判斷。只敢說「有過」，沒過不直接判壞（可能是手遮到、太吵），留給人測
const TONES = [220, 440, 880, 1760, 3520];
const heard = (noise, peak) => TONES.filter((_, i) => peak[i] > -85 && peak[i] - noise[i] > 12).length >= 4; // 五個音聽到四個以上（小喇叭低音本來就弱）
// 上下兩顆喇叭分不分得出來：左、右聲道各放一次，兩次都要聽到、大小聲要有差。差不多大聲＝可能被手機混在一起放，不算
const EAR = [880, 1760, 3520];
const twoSpk = (noise, l, r) => { const lv = (p) => p.reduce((a, b) => a + b, 0) / p.length, hear = (p) => p.filter((x, i) => x > -85 && x - noise[i] > 12).length >= 2, L = Math.round(lv(l)), R = Math.round(lv(r)); return { l: L, r: R, ok: hear(l) && hear(r) && Math.abs(L - R) >= 6 }; };
const seen = (mean, sd) => mean > 8 && sd > 4; // 不是全黑，也不是一片平的
// 分得出單顆鏡頭就只測單顆，跳過「雙鏡頭／三鏡頭」這種合在一起的選項
const lenses = (all) => { const b = all.filter((d) => d.kind === "videoinput" && /back|rear|後|后|背/i.test(d.label)), one = b.filter((d) => !/dual|triple|雙|双|三/i.test(d.label)); return one.length ? one : b; };
// 蘋果設定裡的健康度最多顯示 100
const health = (d) => (d && d.dc && d.nc ? Math.min(100, Math.round((d.nc / d.dc) * 100)) || null : null);
const devRows = (d, shop) => { const h = health(d), p = publicDev(d); return [["容量", d.cap], ["系統", d.ios && "iOS " + d.ios], ["電池健康度", h && "約 " + h + "%", h && h < 80 ? "bad" : ""], ["電池循環", d.cyc !== null && d.cyc + " 次"], ["電池容量", d.nc && d.dc && `${d.nc} / ${d.dc} mAh`], ["IMEI", shop ? d.im : p.im],
  ...(shop ? [["IMEI 2", d.im2], ["序號", d.sn], ["型號", d.mn], ["啟用狀態", d.act === 1 ? "已啟用" : d.act === 0 ? "還沒啟用" : "讀不到"], ["尋找", d.fmi === 1 ? "開著" : d.fmi === 0 ? "已關閉" : "讀不到，請看手機設定", d.fmi === 0 ? "ok" : "bad"], ...["face", "signal"].map((k) => [PART[k][1], partSay(d, k), d[PART[k][0]] === 1 ? "" : "bad"]), ["異常重開機", resets(d)]] : [])].filter((x) => x[1]); };
const decodeDev = (t) => { const a = JSON.parse(unb64(t)); if (a[0] !== 1 || !/^iPhone/.test(a[1])) throw Error("機身資料不對"); return { model: String(a[1]).slice(0, 40), dev: unpackDev(a[2]), tk: TK.test(a[3] || "") ? a[3] : "" }; };
const b64 = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = (t) => new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)));

// 報告 ⇄ 網址 # 後面的字（# 後面不會傳到伺服器）
const packRes = (res) => [ITEMS.map((i) => { const r = res[i.id]; return r ? (r.s ? 1 : 0) : 2; }).join(""), (res.battery && res.battery.v) || 0, Object.fromEntries(ITEMS.flatMap((i, k) => (res[i.id] && res[i.id].note ? [[k, res[i.id].note]] : [])))];
const unpackRes = (a) => { if (!Array.isArray(a) || !/^[012]{1,40}$/.test(a[0])) throw Error("報告內容不對"); const res = {}, notes = a[2] && typeof a[2] === "object" ? a[2] : {};
  ITEMS.forEach((i, k) => { const c = a[0][k]; if (c !== "0" && c !== "1") return; res[i.id] = { s: +c }; if (notes[k]) res[i.id].note = String(notes[k]).slice(0, 80); });
  const v = Math.round(+a[1]); if (res.battery && v >= 1 && v <= 100) res.battery.v = v; return res; };
const encode = (r) => b64(JSON.stringify([1, r.model, r.use, r.at, r.tag || "", packRes(r.res), r.before ? [r.before.at, packRes(r.before.res)] : 0, r.dev ? packDev(r.dev) : 0, r.sid || 0, r.quick ? 1 : 0]));
const decode = (t) => { const a = JSON.parse(unb64(t));
  if (a[0] !== 1 || !Object.hasOwn(USE, a[2]) || !Number.isFinite(a[3]) || Math.abs(a[3]) > 8e15) throw Error("報告內容不對");
  const r = { model: String(a[1]).slice(0, 40), use: a[2], at: a[3], tag: String(a[4] || "").slice(0, 20), res: unpackRes(a[5]) };
  if (a[6] && Number.isFinite(a[6][0]) && Math.abs(a[6][0]) <= 8e15) r.before = { at: a[6][0], res: unpackRes(a[6][1]) }; if (a[7]) r.dev = unpackDev(a[7]); if (Number.isFinite(a[8]) && a[8] > 0) r.sid = a[8]; if (a[9] === 1) r.quick = 1; return r; };

// 找同一支手機上次的報告：兩邊都有序號就只看序號；不然要機型和單號都一樣，沒填單號就不比（免得比到別人的手機）。
// sid＝這一輪從哪時開始測，同一輪存兩次不能拿來跟自己比
const sn = (x) => (x.dev && x.dev.sn) || "", same = (x, r) => (sn(x) && sn(r) ? sn(x) === sn(r) : !!r.tag && x.model === r.model && x.tag === r.tag);
const findBefore = (recs, r) => recs.filter((x) => same(x, r) && x.at < r.at && !(x.sid && x.sid === r.sid)).sort((a, b) => b.at - a.at).map((x) => ({ at: x.at, res: x.res }))[0];
// 修之前有問題→現在正常＝修好；修之前正常→現在有問題＝新問題
const diff = (b, a) => { const o = { fixed: [], worse: [], still: [] }; for (const i of ITEMS) { const x = b[i.id], y = a[i.id]; if (!x || !y) continue; if (!x.s && y.s) o.fixed.push(i.id); if (x.s && !y.s) o.worse.push(i.id); if (!x.s && !y.s) o.still.push(i.id); } return o; };

// 用螢幕大小猜機型（同尺寸有好幾款，只拿來排前面，還是要人選）
const SIZE = { "375x667": ["8", "7", "SE 2", "SE 3"], "414x736": ["8 Plus", "7 Plus"], "375x812@3": ["X", "XS", "11 Pro", "12 Mini", "13 Mini"], "414x896@3": ["XS Max", "11 Pro Max"], "414x896@2": ["XR", "11"], "390x844": ["12", "12 Pro", "13", "13 Pro", "14", "16e", "17e"], "428x926": ["12 Pro Max", "13 Pro Max", "14 Plus"], "393x852": ["14 Pro", "15", "15 Pro", "16"], "430x932": ["14 Pro Max", "15 Plus", "15 Pro Max", "16 Plus"], "402x874": ["16 Pro", "17", "17 Pro", "18 Pro"], "440x956": ["16 Pro Max", "17 Pro Max", "18 Pro Max"], "420x912": ["17 Air"] };
const guess = (w, h, d) => { const k = Math.min(w, h) + "x" + Math.max(w, h); return (SIZE[k + "@" + d] || SIZE[k] || []).map((x) => "iPhone " + x); };

window.CK = { ITEMS, ORDER, CAT, QUICK, itemsOf, scopeOf, USE, isIPhone, itemOf, word, cls, count, summary, encode, decode, findBefore, diff, guess, unpackDev, publicDev, health, devRows, decodeDev, encodeDev, keysOf, KEYN, TONES, heard, EAR, twoSpk, partSay, seen, lenses };
})();
