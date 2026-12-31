// 手機檢測：畫面和各項測試。客人版＝index.html；店裡版＝index.html?shop=1（單號、存報告、跟上次對照）
(() => {
const { ITEMS, ORDER, CAT, QUICK, itemsOf, scopeOf, USE, isIPhone, itemOf, word, cls, count, summary, encode, decode, findBefore, diff, guess, publicDev, health, devRows, decodeDev, KEYN, TONES, heard, EAR, twoSpk, partSay, seen, lenses } = window.CK;
const PH = window.PHONES, SHOP = new URLSearchParams(location.search).has("shop"), app = document.querySelector("#app");
const $ = (q) => app.querySelector(q), esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const nice = (m) => m.replace(/ Mini$/, " mini"), day = (t) => new Date(t).toLocaleString("zh-TW", { year: "numeric", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });
const LOGO = '<img src="logo.png" alt="CHIU189手機維修中心" width="56" height="56">';


/* 存在這支手機裡 */
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
let cur = load("ck_now", null), recs = load("ck_recs", []);
if (!Array.isArray(recs)) recs = [];
if (cur && (!cur.res || !cur.model || !USE[cur.use])) cur = null;
const keep = () => { later(); return save("ck_now", cur); };
/* 回傳店裡：掃 Mac 的 QR 進來才有通行證（tk，前半是 Mac 那筆紀錄的編號）。測的途中就會送；照片、錄音、位置都不送。
   先放進待傳區（ck_out，一筆紀錄一格）再送，送到才拿掉：斷線、關掉、換下一支手機都不會掉 */
const API = "https://chiu189-check.chiu189-price.workers.dev/put", LINED = ["battery", "port", "keys"];
const recId = (r) => String((r && r.tk) || "").split(".")[0], sig = (r) => JSON.stringify([recId(r), r.res, r.tag, r.quick]);
const tested = (r) => !!(r && r.tk && Object.keys(r.res).some((i) => !LINED.includes(i) || (r.auto || {})[i] !== JSON.stringify(r.res[i]))); // 只有插線帶進來的，不算開始測
let wait = 0, busyUp = null, up = "", mem = null;
// 待傳區每次都重讀：相機掃 QR 可能另開分頁，舊分頁不能拿自己記得的蓋掉新的。存不進去才放記憶體
const box = () => { const o = mem || load("ck_out", {}); return o && typeof o === "object" && !Array.isArray(o) ? o : {}; };
const put = (id, x) => { const o = box(); if (x) o[id] = x; else delete o[id]; if (!save("ck_out", o)) mem = o; };
const keepCur = () => { const d = load("ck_now", null); if (d && cur && d.sid === cur.sid) save("ck_now", cur); };
// n 只會變大：手機時間不準、被往回調，補測的結果也不會被當成舊的
const tick = () => { const n = Math.max(Date.now(), (+load("ck_n", 0) || 0) + 1); save("ck_n", n); return n; };
const pack = (r) => { const n = tick(); return { g: sig(r), n, t: r.tk, m: r.model, body: JSON.stringify({ t: r.tk, n, r: encode({ ...r, at: r.at || n, before: 0, dev: r.dev && { ...r.dev, im: publicDev(r.dev).im, im2: "" } }) }) }; };
const queued = (r) => { const x = box()[recId(r)]; return x ? x.g === sig(r) && x.t === r.tk : r.sent === sig(r); };
const queue = (r = cur) => { if (r === cur) clearTimeout(wait); if (tested(r) && !queued(r)) put(recId(r), pack(r)); };
const later = () => { clearTimeout(wait); if (tested(cur) && !queued(cur)) wait = setTimeout(push, 2500); };
const push = () => { queue(); return (busyUp = busyUp || drain().finally(() => { busyUp = null; })); };
async function drain() { const skip = new Set(); for (;;) { const o = box(), id = Object.keys(o).find((i) => !skip.has(i)); if (!id) return; const x = o[id], me = () => cur && recId(cur) === id; if (me()) show("傳回店裡…"); let c = 0;
  try { c = (await within(fetch(API, { method: "POST", headers: { "Content-Type": "text/plain" }, body: x.body }), 15000)).status; } catch (e) {}
  const done = c === 200 || c === 400 || c === 403; if (!done) skip.add(id); else if ((box()[id] || {}).n === x.n) put(id);
  if (c === 200) { if (me()) { cur.sent = x.g; keepCur(); if (!box()[id]) show("結果傳回店裡了。"); } }
  else if (!done) { if (me()) show("結果還沒傳回店裡，手機連上網路後再試。", 1); }
  else if (me()) { if (cur.tk === x.t) { cur.tk = ""; keepCur(); show("這張 QR 過期了，結果沒傳回店裡。在 Mac 再讀一次、重新掃，前面測的都還在。"); } }
  else { try { store(decode(JSON.parse(x.body).r)); } catch (e) {} save("ck_lost", nice(x.m || "手機")); } // 前一支手機的過期了：報告改存在這支手機，下次開頁會講
} }
const show = (t, redo) => { up = t ? [t, redo] : ""; const e = $("#up"); if (!e) return; e.textContent = t || ""; if (redo) { const b = document.createElement("button"); b.className = "back"; b.textContent = "再傳一次"; b.onclick = push; e.append(b); } };
addEventListener("online", push);
function store(r) { recs = recs.filter((x) => !((r.sid && x.sid === r.sid && x.model === r.model) || (x.at === r.at && x.model === r.model && (x.tag || "") === (r.tag || "")))); recs.unshift(r); recs.length = Math.min(recs.length, 200); return save("ck_recs", recs); }

/* 換頁：測試和報告各佔一格上一頁，手機的返回鍵才會回到拆解圖 */
let stop = [], view = "";
const clean = () => { for (const f of stop.splice(0)) try { f(); } catch (e) {} };
function draw(html, name) { clean(); view = name; app.innerHTML = html; scrollTo(0, 0); const h = $("h1"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
// 每一層記得自己怎麼畫，返回時才會回到剛剛那一頁（重新整理後就回主畫面）
let views = [];
const depth = () => (history.state && history.state.in) || 0;
const open = (f) => { const d = depth() + 1; views[d] = f; history.pushState({ in: d }, ""); f(); };
const back = () => (depth() ? history.back() : home());
const swap = (f) => { views[depth()] = f; f(); };
addEventListener("popstate", () => (views[depth()] || home)());
addEventListener("pagehide", () => { clean(); queue(); const x = cur && box()[recId(cur)]; if (x) try { fetch(API, { method: "POST", headers: { "Content-Type": "text/plain" }, body: x.body, keepalive: true }).catch(() => {}); } catch (e) {} });
const home = () => (cur ? main() : start());

/* 把插線資料放進一份檢測；電池直接用讀到的，不用再填 */
const addDev = (r, dev) => { const was = { ...r.res }; r.dev = dev; const v = health(dev); if (v) r.res.battery = v >= 80 ? { s: 1, v } : { s: 0, v, note: "低於 80%，建議換電池" }; if (dev.chg === 1 && !r.res.port) r.res.port = { s: 1, note: "插線時有在充電" };
  if (dev.keys) r.res.keys = dev.keys === "ok" ? { s: 1, note: "插線實測，每顆都有反應" } : { s: 0, note: dev.keys.split(",").map((k) => KEYN[k]).filter(Boolean).join("、") + "沒反應" };
  r.auto = r.auto || {}; for (const i of LINED) if (r.res[i] !== was[i]) r.auto[i] = JSON.stringify(r.res[i]); };
const devList = (d, shop) => `<ul class="list">${devRows(d, shop).map((x) => `<li><span>${x[0]}</span><b class="${x[2] || ""}">${esc(x[1])}</b></li>`).join("")}</ul>`;
const lockWarn = (r) => (SHOP && r.dev && r.dev.fmi !== 0 ? `<p class="alert">${r.dev.fmi === 1 ? "「尋找」還開著" : "讀不到「尋找」有沒有關"}。要回收或轉賣，先請客人關掉。</p>` : "");

/* ── 開始（pre＝剛掃進來的插線資料） ── */
function start(pre) {
  const g = guess(screen.width, screen.height, devicePixelRatio), ios = /iPhone/.test(navigator.userAgent), and = /Android/.test(navigator.userAgent);
  const lost = load("ck_lost", ""); if (lost) save("ck_lost", "");
  const opt = (m) => `<option value="${m}">${nice(m)}</option>`, all = Object.keys(PH).reverse();
  draw(`<div class="w"><div class="head"><div><h1>手機檢測</h1><p class="m">照著一項一項測，最後會有一張報告。</p></div>${LOGO}</div>
  ${lost ? `<p class="hint">${esc(lost)}的結果沒傳回店裡（QR 過期），報告在下面「存過的報告」。</p>` : ""}${pre && pre.tk ? '<p class="m" style="margin-top:12px">測試結果會傳回店裡存檔。照片、錄音和位置不會傳。</p>' : ""}${pre ? `<h2>插線讀到的資料</h2>${devList(pre.dev, SHOP)}${cur && Object.keys(cur.res).length ? `<p class="hint">${esc(nice(cur.model))} 還沒測完，按「開始檢測」會換掉它。</p>` : ""}${cur && cur.model === pre.model && (!cur.dev || (pre.tk && cur.dev.sn === pre.dev.sn)) ? '<button class="btn g" id="addcur">加到正在測的這支</button>' : ""}` : ""}
  <label class="field"><span>要測的手機</span><select id="mo"><option value="">選機型</option>${ios && g.length ? `<optgroup label="可能是這幾款">${g.map(opt).join("")}</optgroup>` : ""}<optgroup label="iPhone">${all.map(opt).join("")}</optgroup>${pre && !PH[pre.model] ? `<option value="${esc(pre.model)}">${esc(pre.model)}</option>` : ""}<optgroup label="其他"><option value="*">Android 手機</option></optgroup></select></label>
  <label class="field" id="an" hidden><span>廠牌和型號</span><input id="am" maxlength="40" placeholder="例如 Samsung S24" autocomplete="off"></label>
  ${SHOP ? `<label class="field"><span>單號或記號（可以不填）</span><input id="tag" maxlength="20" autocomplete="off"></label><p class="m" style="margin-top:6px">同一支手機下次填一樣的，報告會自動列出前後差別。插線讀過序號就不用填。</p>` : ""}
  ${SHOP && recs.some((r) => !pre || (r.model === pre.model && (!r.dev || r.dev.sn === pre.dev.sn))) ? `<h2>${pre ? "或加進存過的報告" : "存過的報告"}</h2>${recs.map((r, i) => [r, i]).filter(([r]) => !pre || (r.model === pre.model && (!r.dev || r.dev.sn === pre.dev.sn))).slice(0, 30).map(([r, i]) => `<button class="saved" data-rec="${i}"><span>${esc(nice(r.model))}${r.tag ? "　" + esc(r.tag) : ""}<br><span class="m">${day(r.at)}</span></span><span class="${r.res && Object.values(r.res).some((x) => !x.s) ? "bad" : "ok"}">${(n => n ? n + " 項有問題" : "測過的都正常")(count(r.res || {}).bad)}</span></button>`).join("")}` : ""}
  <div class="row"><button class="btn" id="go" disabled>開始檢測</button></div></div>`, "start");
  const mo = $("#mo"), am = $("#am"), chk = () => { $("#an").hidden = mo.value !== "*"; $("#go").disabled = !(mo.value === "*" ? am.value.trim() : mo.value); };
  mo.onchange = chk; am.oninput = chk;
  if (pre) { mo.value = pre.model; mo.disabled = true; chk(); const c = $("#addcur"); if (c) c.onclick = () => { addDev(cur, pre.dev); cur.tk = pre.tk || cur.tk; keep(); back(); }; }
  if (and && !pre) { mo.value = "*"; chk(); if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) navigator.userAgentData.getHighEntropyValues(["model"]).then((x) => { if (x.model && am.isConnected && !am.value) { am.value = x.model; chk(); } }).catch(() => {}); }
  $("#go").onclick = () => { cur = { model: mo.value === "*" ? am.value.trim() : mo.value, use: "self", sid: Date.now(), tag: SHOP ? $("#tag").value.trim() : "", at: Date.now(), res: {} }; if (pre) { addDev(cur, pre.dev); cur.tk = pre.tk; } show(""); keep(); pre ? back() : main(); };
  app.querySelectorAll("[data-rec]").forEach((b) => (b.onclick = () => { const r = recs[+b.dataset.rec]; if (pre) { const had = r.res.battery; addDev(r, pre.dev); if (had) r.res.battery = had; if (pre.tk) r.tk = pre.tk; if (!save("ck_recs", recs)) return; queue(r); push(); return report(r, 1); } open(() => report(r, 1)); }));
}

const nextId = (r) => { const m = scopeOf(r).map((i) => i.id); return ORDER.find((i) => m.includes(i) && !r.res[i] && !(r.skip && r.skip[i])); };
const live = () => report({ ...cur, before: findBefore(recs, cur) }, 0, 1);
const doneN = () => scopeOf(cur).filter((i) => cur.res[i.id] || (cur.skip && cur.skip[i.id])).length;
/* ── 主畫面：進度圈＋清單，清單點一下就單獨測那項 ── */
function main() {
  const nx = nextId(cur), any = Object.keys(cur.res).length, n = itemsOf(cur.model).length, auto = AUTO.every((i) => !cur.res[i]);
  draw(shell({ main: 1, h: `<p class="m">${esc(nice(cur.model))}${cur.tag ? "　" + esc(cur.tag) : ""}</p><h1>${any ? summary(cur.res, cur.model, cur.quick) : "手機檢測"}</h1>`, sheet: `
  ${auto ? `<h2>${SHOP ? "這次要測幾項？" : `一路帶你測完 ${n} 項`}</h2>${SHOP ? '<p class="m">收機用快速，回收或賣二手機用完整。</p>' : ""}<p class="m">${SHOP ? "音量調大、關藍牙耳機，詢問都按「允許」。" : "先把音量調大、關掉藍牙耳機，找個安靜明亮的地方。跳出詢問都按「允許」。"}</p>` : ""}
  <div class="row"><button class="btn ${nx ? "g" : ""}" id="rp" ${any ? "" : "hidden"}>看報告</button>${!nx ? "" : auto ? (SHOP ? `<button class="btn" id="qk">快速 ${QUICK.length} 項</button><button class="btn g" id="au">完整 ${n} 項</button>` : '<button class="btn" id="au">開始</button>') : `<button class="btn" id="nx">繼續測${itemOf(nx, cur.model).n}</button>`}</div>
  ${SHOP && !auto ? `<button class="back sk" id="sw">${cur.quick ? `改測完整 ${n} 項` : `改測快速 ${QUICK.length} 項`}</button>` : ""}
  <button class="back sk" id="re">重新測或換手機</button>` }), "main");
  app.querySelectorAll("[data-t]").forEach((b) => (b.onclick = () => open(() => test(b.dataset.t))));
  if ($("#nx")) $("#nx").onclick = () => open(() => test(nextId(cur), 1));
  const mode = (q) => { if (q) cur.quick = 1; else delete cur.quick; keep(); };
  if ($("#au")) $("#au").onclick = () => { mode(0); open(autoTest); };
  if ($("#qk")) $("#qk").onclick = () => { mode(1); open(autoTest); };
  if ($("#sw")) $("#sw").onclick = () => { mode(!cur.quick); main(); };
  $("#rp").onclick = () => { cur.at = Date.now(); keep(); open(live); };
  const re = $("#re"); re.onclick = () => { if (any && !re.dataset.sure) { re.dataset.sure = 1; re.textContent = "再按一次，這次的結果會清掉"; return; } push(); cur = null; localStorage.removeItem("ck_now"); start(); };
}
let lastP = 0, lastY = 0; // 換頁時從上一頁的位置接著動
const ROW = 48, inFlow = () => { const m = scopeOf(cur).map((i) => i.id); return ORDER.filter((i) => m.includes(i)); };
const stat = (id) => { const x = cur.res[id]; return x ? [cls(x), word(x, id)] : cur.skip && cur.skip[id] ? ["no", "沒測到"] : ["", ""]; };
function shell(o) {
  const its = inFlow(), n = its.length, k = doneN(), tag = o.main ? "button" : "div", pc = Math.round((k / n) * 100); if (o.main) { lastP = pc; lastY = 0; }
  return `<div class="go ${o.main ? "home" : ""}"><div class="top">${o.main ? "" : '<button class="back" id="bk">返回</button>'}<div class="head"><div>${o.h}</div>${LOGO}</div>${o.main ? lockWarn(cur) : ""}</div>
  <div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/><circle class="p" cx="50" cy="50" r="44" pathLength="100" style="stroke-dashoffset:${100 - lastP};opacity:${lastP ? 1 : 0}"/></svg><div><b id="pc">${pc}%</b><span class="m" id="pn">${k} / ${n} 項</span></div></div>
  <div class="win"><div class="ls" style="transform:translateY(${-lastY}px)">${its.map((i) => { const [c, w] = stat(i); return `<${tag} class="li ${c}" ${o.main ? "data-t" : "data-i"}="${i}"><span>${itemOf(i, cur.model).n}</span><b>${w}</b></${tag}>`; }).join("")}</div></div>
  ${o.sheet ? `<div class="sheet ${o.main ? "" : "up"}">${o.sheet}</div>` : ""}</div>`;
}
/* 測試畫面：後面是進度圈和清單，前面滑出會動的示意圖、說明和按鈕 */
const frame = (id, inner) => shell({ h: '<p class="big">換你動手</p>', sheet: `<div class="view">${fig(id)}</div>${inner}` });
// 清單捲到正在測的那項，圈圈跑到現在的進度。pass＝自動測到一半的暫時結果
function fly(id, pass) { const its = inFlow(), k = its.indexOf(id), ls = $(".ls"); if (!ls) return; const done = pass ? k : doneN(), P = $(".ring .p");
  for (const e of ls.children) { const i = e.dataset.i, [c, w] = i === id ? ["cur", "測試中"] : pass && its.indexOf(i) < k ? (pass[i] ? (["net", "mic", "gps"].includes(i) ? ["ok", "正常"] : ["", "等你確認"]) : ["", "等一下手動測"]) : stat(i); e.className = "li " + c; e.lastChild.textContent = w; }
  void ls.offsetWidth; lastY = Math.max(0, k - 1) * ROW; lastP = Math.round((done / its.length) * 100); ls.style.transform = `translateY(${-lastY}px)`; P.style.strokeDashoffset = 100 - lastP; P.style.opacity = lastP ? 1 : 0; $("#pc").textContent = lastP + "%"; $("#pn").textContent = `${done} / ${its.length} 項`; }

/* 示意圖：同一支線條手機，換裡面的圖案 */
const BODY = '<rect x="62" y="20" width="76" height="160" rx="15"/><path d="M90 34h20"/>', wv = (a, b) => `<path class="an-w" d="${a}"/><path class="an-w b" d="${b}"/>`, inn = (d) => BODY + `<path class="an-w" d="${d}"/>`;
const FIG = {
  net: BODY + '<path d="M100 122v.5"/>' + wv("M88 106q12-11 24 0", "M79 92q21-19 42 0"), spk: BODY + wv("M84 194q16 10 32 0", "M74 206q26 17 52 0"), ear: BODY + wv("M84 8q16-10 32 0", "M74-4q26-17 52 0"),
  mic: inn("M100 72a9 9 0 0 1 9 9v18a9 9 0 0 1-18 0V81a9 9 0 0 1 9-9M82 98a18 18 0 0 0 36 0M100 116v12"), rear: inn("M78 100a22 22 0 1 0 44 0a22 22 0 1 0-44 0M92 100a8 8 0 1 0 16 0a8 8 0 1 0-16 0"), gps: inn("M100 126c-14-18-20-26-20-36a20 20 0 0 1 40 0c0 10-6 18-20 36zM94 90a6 6 0 1 0 12 0a6 6 0 1 0-12 0"),
  tilt: `<g class="an-tilt">${BODY}</g><path d="M22 60q-14 40 0 80M178 60q14 40 0 80" opacity=".5"/>`, gyro: `<g class="an-shake">${BODY}</g><path d="M30 50l-14 14M170 50l14 14M30 150l-14-14M170 150l14-14" opacity=".5"/>`, compass: `<g class="an-spin">${BODY}<path d="M100 122V78M86 92l14-14 14 14"/></g>`,
  touch: BODY + '<path d="M78 58h44v26H78v26h44v26H78" opacity=".35"/><circle class="an-swipe" cx="78" cy="58" r="10" fill="currentColor"/>', multi: BODY + '<g class="an-w"><circle cx="84" cy="108" r="8"/><circle cx="100" cy="88" r="8"/><circle cx="117" cy="104" r="8"/></g>', disp: '<rect class="an-col" x="62" y="20" width="76" height="160" rx="15"/>',
  vibe: `<g class="an-buzz">${BODY}</g>` + wv("M46 74q-8 26 0 52M154 74q8 26 0 52", "M32 64q-12 36 0 72M168 64q12 36 0 72"), keys: `${BODY}<path d="M58 62v20M58 94v20M142 72v30"/><g class="an-push"><path d="M6 72h34M28 60l12 12-12 12"/></g>`,
  face: inn("M88 88v8M112 88v8M86 112q14 13 28 0M76 82V72h10M124 82V72h-10M76 122v10h10M124 122v10h-10"), home: BODY + '<circle class="an-w" cx="100" cy="160" r="10"/>', torch: BODY + '<circle cx="84" cy="56" r="7"/><path class="an-w" d="M84 36v-26M68 44L44 24M64 60H36M70 72L48 92"/>',
  signal: inn("M80 118v-8M93 118V98M107 118V86M120 118V74"), call: inn("M84 76q-6 34 34 48l8-12-14-9-7 5q-8-5-10-14l6-6-6-14z"), prox: BODY + '<g class="an-down"><rect x="46" y="4" width="108" height="50" rx="20" fill="#2a2a30"/></g>', bt: inn("M86 86l28 28-14 14V72l14 14-28 28"),
  port: BODY + '<path d="M92 170h16"/><g class="an-up"><path d="M90 190h20v18H90zM100 208v14"/></g>', qi: inn("M106 70L86 102h26l-18 32"), hp: inn("M78 104v-4a22 22 0 0 1 44 0v4M74 106h9v18h-9zM117 106h9v18h-9z"), nfc: BODY + '<g class="an-down"><rect x="60" y="-18" width="80" height="30" rx="7" fill="#2a2a30"/></g>', battery: inn("M80 88h34v26H80zM120 97v8M88 96v10M96 96v10"), body: `<g class="an-tilt">${BODY}</g>` };
FIG.front = FIG.rear;
const fig = (id) => `<svg class="i" viewBox="0 -22 200 246" aria-hidden="true">${FIG[id === "face" && /^iPhone ([78]|SE)/.test(cur.model) ? "home" : id]}</svg>`;

/* ── 測試共用 ── */
// seq＝一路帶到底：按完直接跳下一項，全部測完就出報告；單獨測的測完回原來那一頁
// 要先按開始才測得到的項目：還沒測之前不給選結果，免得一路按「正常」過去
const NEED = ["touch", "disp", "mic", "spk", "ear", "hp", "net", "gps", "rear", "front", "vibe"];
const ready = () => { const j = $("#jr"); if (!j) return; j.hidden = false; app.querySelectorAll("#box .btn:not(.g)").forEach((b) => b.classList.add("g")); };
let miss = {}; // 自動測沒測成的，手動測時提醒一句（不存）
function test(id, seq) {
  const it = itemOf(id, cur.model), old = cur.res[id], skipT = it.acc ? `沒有${it.acc}，先跳過` : "先跳過";
  draw(frame(id, `<h1>${it.n}<span id="cd" aria-hidden="true"></span></h1><div class="stage">${it.steps ? `<ol>${it.steps.map((x) => `<li>${x}</li>`).join("")}</ol>` : `<p>${it.t}</p>`}<div id="box"></div>${[it.tip, SHOP && it.shop].filter(Boolean).map((x) => `<p class="tipx">${x}</p>`).join("")}</div>
  <div id="judge"><div class="row" id="jr"><button class="btn ng" id="ng">有問題</button><button class="btn good" id="ok">正常</button></div>${seq ? `<button class="back sk" id="sk">${skipT}</button>` : ""}</div>`), "test"); fly(id);
  const next = () => { cur.at = Date.now(); keep(); if (!seq) return back(); const n = nextId(cur); n ? swap(() => test(nextId(cur) || n, 1)) : swap(live); };
  const done = (s, x = {}) => { cur.res[id] = { s, ...x }; if (cur.skip) delete cur.skip[id]; delete miss[id]; next(); };
  const skip = (t) => { (cur.skip = cur.skip || {})[id] = t; delete miss[id]; next(); };
  $("#bk").onclick = back; $("#ok").onclick = () => done(1); if (seq) $("#sk").onclick = () => skip(it.acc ? `沒有${it.acc}` : "先跳過");
  // 有問題：多問一句哪裡有問題（可以空白）
  const bad = (hint) => { clean(); $("#cd").textContent = ""; $("#box").innerHTML = ""; $("#judge").innerHTML = `<label class="field"><span>哪裡有問題？（可以不寫）</span><textarea id="nt" maxlength="80">${esc(hint || (old && old.note) || "")}</textarea></label><div class="row"><button class="btn" id="sv">記下來</button></div>`; $("#sv").onclick = () => { const n = $("#nt").value.trim(); done(0, n ? { note: n } : {}); }; };
  $("#ng").onclick = () => bad();
  // 倒數：時間到只算沒測到，不算壞。單獨測的時間到就讓人自己選
  let tm; const free = (t) => { clearInterval(tm); $("#judge").classList.remove("cnt"); $("#cd").textContent = ""; $("#jr").hidden = false; say($("#box"), t); };
  const time = (sec) => { $("#judge").classList.add("cnt"); let n = sec; const cd = $("#cd"); $("#jr").hidden = true; cd.textContent = n; clearInterval(tm); tm = setInterval(() => { if (document.hidden) return; cd.textContent = --n; if (n > 0) return; clearInterval(tm); seq ? skip("時間到，沒測到") : free("時間到，沒測到，不代表壞掉。可以返回再試一次，或自己選結果。"); }, 1000); stop.push(() => clearInterval(tm)); };
  if (NEED.includes(id) && !(id === "vibe" && !isIPhone(cur.model) && !navigator.vibrate)) $("#jr").hidden = true;
  if (miss[id]) say($("#box"), miss[id], 1);
  if (RUN[id]) RUN[id]($("#box"), { done, bad, it, time, free });
}
const goFull = (f) => { if (document.fullscreenEnabled) f.requestFullscreen({ navigationUI: "hide" }).catch(() => {}); };
const leaveFull = () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); };
const say = (box, t, wait) => { if (!wait) ready(); let p = box.querySelector(".hint"); if (!p) { p = document.createElement("p"); p.className = "hint"; p.setAttribute("role", "status"); box.append(p); } p.textContent = t; };
const btn = (box, t, f) => { const b = document.createElement("button"); b.className = "btn"; b.textContent = t; b.onclick = f; box.append(b); return b; };
const why = (e, what) => (!navigator.mediaDevices ? `這個瀏覽器不能用${what}，請改用 Safari 或 Chrome 開。` : e && e.name === "NotAllowedError" ? `沒有開放使用${what}。重新整理後再按「允許」，或直接用手機內建的 App 試，再選結果。` : e && e.name === "NotFoundError" ? `找不到${what}，可能是壞了，也可能是瀏覽器擋住。用內建 App 再確認一次。` : `${what}打不開。先關掉其他正在用的 App，再試一次。`);
const kill = (s) => s && s.getTracks().forEach((t) => t.stop());

const RUN = {
  touch(box, { done, bad }) { btn(box, "開始", () => {
    const f = document.createElement("div"); f.className = "full grid"; f.innerHTML = "<i></i>".repeat(98) + '<div class="tip">用手指把每一格滑成綠色</div><button class="btn">有地方沒反應</button>';
    const cells = [...f.querySelectorAll("i")], tip = f.querySelector(".tip"), b = f.querySelector("button"); let left = 98, timer;
    const wake = () => { clearTimeout(timer); b.hidden = true; timer = setTimeout(() => (b.hidden = false), 2500); };
    const hit = (x, y) => { const r = f.getBoundingClientRect(), c = Math.floor(((x - r.left) / r.width) * 7), w = Math.floor(((y - r.top) / r.height) * 14); const e = c >= 0 && c < 7 && w >= 0 && w < 14 && cells[w * 7 + c]; if (e && !e.classList.contains("on")) { e.classList.add("on"); left--; } if (!left) { end(); done(1); } };
    const mv = (e) => { if (e.target === b || !left) return; if (e.pointerType === "mouse" && !e.buttons) return; tip.hidden = true; wake(); for (const p of (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e])) if (left) hit(p.clientX, p.clientY); };
    const end = () => { clearTimeout(timer); f.remove(); leaveFull(); };
    f.addEventListener("pointerdown", mv); f.addEventListener("pointermove", mv); f.addEventListener("touchmove", (e) => e.preventDefault(), { passive: false });
    b.onclick = () => { const n = left; end(); bad(`${n} 格沒反應`); }; app.append(f); goFull(f); stop.push(end); }); },

  // iPhone 不給網頁全螢幕；影片播放器會在四周留黑邊（12/27 用戶 18 Pro 實測），別再試影片。
  // 做法：顏色是網頁本身的長內容（不能用 position:fixed，會被切在上下兩條之間），捲到中間，墊到時間列和網址列底下
  disp(box) {
    const C = [["#fff", "白"], ["#f00", "紅"], ["#0f0", "綠"], ["#00f", "藍"], ["#000", "黑"]];
    btn(box, "開始", (ev) => { const b = ev.currentTarget, root = document.documentElement, meta = document.querySelector("meta[name=theme-color]"), old = meta.content, y = scrollY, f = document.createElement("button"); let i = 0, ended = false;
      const end = () => { if (ended) return; ended = true; f.remove(); root.classList.remove("flooding"); root.style.background = document.body.style.background = ""; meta.content = old; leaveFull(); scrollTo(0, y); };
      const mid = () => scrollTo(0, (root.scrollHeight - innerHeight) / 2);
      const set = () => { const c = C[i]; f.style.background = root.style.background = document.body.style.background = meta.content = c[0]; f.setAttribute("aria-label", c[1] + "色，點一下換下一色"); mid(); };
      f.className = "flood"; f.onclick = () => { if (++i < C.length) return set(); end(); b.textContent = "再看一次"; say(box, "五個顏色都看完了，選一個結果。沒看清楚就按「再看一次」。"); };
      root.classList.add("flooding"); document.body.append(f); set(); requestAnimationFrame(() => ended || mid()); goFull(f); stop.push(end); }); },

  rear: (box) => camera(box, "environment"), front: (box) => camera(box, "user"),

  mic(box) { const b = btn(box, "開始錄音", async () => {
    b.disabled = true; let s, ac; const off = () => { kill(s); if (ac && ac.state !== "closed") ac.close(); };
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
      s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      if (!b.isConnected) return off(); stop.push(off);
      box.querySelectorAll("audio,.meter").forEach((x) => x.remove());
      const an = ac.createAnalyser(), buf = new Uint8Array(1024); an.fftSize = 1024; ac.createMediaStreamSource(s).connect(an);
      const m = document.createElement("div"); m.className = "meter"; m.innerHTML = "<i></i>"; box.append(m); say(box, "錄音中，請說話", 1);
      const rec = new MediaRecorder(s), bits = []; let peak = 0, on = true;
      const tick = () => { if (!on) return; an.getByteTimeDomainData(buf); let p = 0; for (const v of buf) p = Math.max(p, Math.abs(v - 128) / 128); peak = Math.max(peak, p); m.firstChild.style.transform = `scaleX(${Math.min(1, p * 2)})`; requestAnimationFrame(tick); };
      rec.ondataavailable = (e) => bits.push(e.data);
      rec.onstop = () => { on = false; off(); if (!b.isConnected) return; const u = URL.createObjectURL(new Blob(bits, { type: rec.mimeType })), a = document.createElement("audio"); a.controls = true; a.src = u; m.replaceWith(a); a.play().catch(() => {}); stop.push(() => { a.pause(); URL.revokeObjectURL(u); });
        b.disabled = false; b.textContent = "再錄一次"; say(box, peak < 0.03 ? "幾乎沒收到聲音。靠近一點再錄一次，還是沒有就選「有問題」。" : "有收到聲音。聽聽看清不清楚，再選結果。"); };
      rec.start(); tick(); const t = setTimeout(() => rec.state === "recording" && rec.stop(), 3000); stop.push(() => { on = false; clearTimeout(t); });
    } catch (e) { off(); if (b.isConnected) { b.disabled = false; say(box, why(e, "麥克風")); } } }); },

  spk(box) { const a = new Audio(tone()); stop.push(() => { a.pause(); URL.revokeObjectURL(a.src); });
    btn(box, "播放聲音", () => { a.currentTime = 0; a.play().then(() => say(box, "播放中。聲音從低到高，每一段都要清楚。")).catch(() => say(box, "播不出來，改用影片或鈴聲試，再選結果。")); }); },

  tilt(box, { done, time, free }) {
    const view = $(".view"), c = document.createElement("div"); c.className = "aim"; c.innerHTML = '<span data-k="l" style="left:12%;top:50%"></span><span data-k="r" style="left:88%;top:50%"></span><span data-k="u" style="left:50%;top:7%"></span><span data-k="d" style="left:50%;top:93%"></span>'; view.append(c);
    const ph = $(".view .i"), hit = new Set(); let base = null, got = false;
    const on = (e) => { if (e.beta == null || e.gamma == null) return; got = true; base = base || [e.beta, e.gamma]; const x = Math.max(-1, Math.min(1, (e.gamma - base[1]) / 28)), y = Math.max(-1, Math.min(1, (e.beta - base[0]) / 28));
      ph.querySelector("g").style.animation = "none"; ph.style.transform = `perspective(700px) rotateY(${x * 38}deg) rotateX(${-y * 38}deg)`; for (const [k, v] of [["l", -x], ["r", x], ["u", -y], ["d", y]]) if (v > 0.9) { hit.add(k); c.querySelector(`[data-k=${k}]`).classList.add("on"); } if (hit.size === 4) { off(); done(1); } };
    const off = () => removeEventListener("deviceorientation", on); let t; stop.push(() => { off(); clearTimeout(t); });
    sensor(box, free, () => { time(15); addEventListener("deviceorientation", on); t = setTimeout(() => got || free("收不到感應資料。先看看手機的「自動旋轉」有沒有作用，再選結果。"), 2500); }); },

  gyro(box, { done, time, free }) { let n = 0, got = false, t; const on = (e) => { const r = e.rotationRate; if (!r || r.alpha == null) return; got = true; if (Math.hypot(r.alpha, r.beta, r.gamma) > 150 && ++n >= 3) { off(); done(1); } };
    const off = () => removeEventListener("devicemotion", on); stop.push(() => { off(); clearTimeout(t); });
    sensor(box, free, () => { time(10); addEventListener("devicemotion", on); t = setTimeout(() => got || free("收不到陀螺儀的資料。玩需要轉手機的遊戲試試，再選結果。"), 2500); }); },

  compass(box, { done, time, free }) { const c = document.createElement("div"), seenS = new Set(); let got = false, t; c.className = "aim"; c.innerHTML = [...Array(8).keys()].map((i) => `<span style="left:${50 + 42 * Math.sin(i * Math.PI / 4)}%;top:${50 - 43 * Math.cos(i * Math.PI / 4)}%"></span>`).join(""); $(".view").append(c);
    const on = (e) => { const h = e.webkitCompassHeading != null ? (e.webkitCompassAccuracy < 0 ? null : e.webkitCompassHeading) : e.absolute && e.alpha != null ? (360 - e.alpha) % 360 : null; if (h == null) return; got = true; const k = Math.round(h / 45) % 8; seenS.add(k); c.children[k].classList.add("on"); if (seenS.size === 8) { off(); done(1); } };
    const E = ["deviceorientation", "deviceorientationabsolute"], off = () => E.forEach((x) => removeEventListener(x, on)); stop.push(() => { off(); clearTimeout(t); });
    sensor(box, free, () => { time(20); E.forEach((x) => addEventListener(x, on)); t = setTimeout(() => got || free("收不到方向資料。打開手機的「指南針」App，看指針會不會跟著轉，再選結果。"), 4000); }); },

  multi(box, { done, time }) { const d = document.createElement("div"); d.className = "pad"; d.innerHTML = '<div class="tip">三根手指同時按這裡</div>'; $(".view").append(d);
    const f = (e) => { e.preventDefault(); const r = d.getBoundingClientRect(), a = [...e.touches]; d.innerHTML = a.length ? a.map((t) => `<i style="left:${t.clientX - r.left}px;top:${t.clientY - r.top}px"></i>`).join("") : '<div class="tip">三根手指同時按這裡</div>'; if (a.length >= 3) { d.replaceWith(d.cloneNode(true)); done(1); } };
    ["touchstart", "touchmove", "touchend"].forEach((x) => d.addEventListener(x, f, { passive: false })); time(15); },

  net(box, { done }) { btn(box, "測網路", async () => { say(box, "連線中…", 1); (await online()) ? box.isConnected && done(1) : box.isConnected && say(box, "連不上。換一個 Wi-Fi 或開行動網路再試，還是不行就選「有問題」。"); }); },
  gps(box, { done }) { btn(box, "測定位", () => { say(box, "抓位置中，最多等 15 秒…", 1); locate().then(() => box.isConnected && done(1), (e) => box.isConnected && say(box, e && e.code === 1 ? "沒有開放定位。到「設定」的「隱私權與安全性」打開「定位服務」，或用地圖 App 試，再選結果。" : "抓不到位置。到窗邊再試一次，或用地圖 App 看看，再選結果。")); }); },

  // 插線讀到的零件狀態只當提醒，結果還是人測
  face: (box) => part(box, "face"), signal: (box) => part(box, "signal"),

  // iPhone 不讓網頁知道有沒有在充電，只能靠插線讀到的（addDev）；Android 的 Chrome 可以自己偵測
  port(box, { done }) { if (!navigator.getBattery || isIPhone(cur.model)) return; navigator.getBattery().then((b) => { if (!box.isConnected) return; const f = () => { if (!box.isConnected) return; b.charging ? done(1, { note: "手機偵測到在充電" }) : say(box, "還沒偵測到充電。插上線等幾秒，還是沒反應就選「有問題」。"); }; stop.push(() => b.removeEventListener("chargingchange", f)); b.addEventListener("chargingchange", f); f(); }).catch(() => {}); },

  // 左右聲道輪流放：聽筒就是上面那顆喇叭，兩邊都放過一定輪得到它。音量放小，因為耳朵會靠近
  ear(box) { const a = new Audio(beeps()); a.loop = true; stop.push(() => { a.pause(); URL.revokeObjectURL(a.src); });
    const b = btn(box, "播放聲音", () => { if (!a.paused) { a.pause(); b.textContent = "播放聲音"; return; } a.play().then(() => { b.textContent = "停止"; ready(); }).catch(() => say(box, "播不出來，改打一通電話聽聽看，再選結果。")); }); },

  hp: (box) => RUN.ear(box),

  vibe(box) { if (isIPhone(cur.model)) { box.innerHTML = '<label class="sw"><span>點這個開關</span><input type="checkbox" switch></label>'; box.querySelector("input").onchange = ready; return; } if (navigator.vibrate) btn(box, "震動一下", () => { navigator.vibrate([300, 150, 300]); ready(); }); },

  battery(box, { done }) { const o = cur.res.battery; box.innerHTML = `<label class="field" style="margin:0"><span>最大容量（%）</span><input id="bv" type="number" inputmode="numeric" min="1" max="100" value="${(o && o.v) || ""}"></label>`; const tell = () => say(box, "低於 80% 會記成「有問題」，也就是建議換電池。", 1); tell();
    const inp = box.querySelector("#bv"), ok = $("#ok"), ng = $("#ng"), sync = () => { const has = inp.value !== ""; ng.hidden = has; $("#jr").hidden = isIPhone(cur.model) && !has; ok.textContent = has ? "記下來" : "正常"; tell(); }; inp.oninput = sync; sync();
    ok.onclick = () => { if (inp.value === "") return done(1); const v = Math.round(+inp.value); if (!(v >= 1 && v <= 100)) return say(box, "請填 1 到 100 的數字。"); done(v >= 80 ? 1 : 0, v >= 80 ? { v } : { v, note: "低於 80%，建議換電池" }); }; },
};

// iPhone 要先同意才給感應資料。自動測開頭問過就直接過，沒問過才要按一下
function sensor(box, free, go) { const D = window.DeviceOrientationEvent, no = "沒有開放使用感應器。改看手機的「自動旋轉」有沒有作用，再選結果。"; if (!D || !D.requestPermission) return go();
  const ask = () => D.requestPermission().then((r) => { if (!box.isConnected) return; const b = box.querySelector("button"); if (b) b.remove(); r === "granted" ? go() : free(no); });
  ask().catch(() => { if (box.isConnected) btn(box, "開始", () => ask().catch(() => box.isConnected && free(no))); }); }
const online = async () => { try { return navigator.onLine && (await within(fetch("logo.png?" + Date.now(), { cache: "no-store" }), 8000)).ok; } catch (e) { return false; } };
const locate = () => new Promise((ok, no) => (navigator.geolocation ? navigator.geolocation.getCurrentPosition(ok, no, { timeout: 15000, maximumAge: 0 }) : no()));
const part = (box, id) => { const t = partSay(cur.dev, id); if (t) say(box, "插線時零件" + t + "。" + (id === "signal" && cur.dev.sim === 0 ? "插卡才測得了。" : "")); };

/* 鏡頭：能分開選的手機可以逐顆切換 */
function camera(box, face) { let s = null, list = [], k = 0, busy = false; const what = "鏡頭"; stop.push(() => { kill(s); s = null; });
  const v = document.createElement("video"); v.playsInline = v.muted = true; v.autoplay = true; v.setAttribute("aria-label", "鏡頭畫面"); if (face === "user") v.style.transform = "scaleX(-1)";
  const go = async (dev) => { if (busy) return; busy = true; b.disabled = true; try { kill(s); s = null; const n = await navigator.mediaDevices.getUserMedia({ video: dev ? { deviceId: { exact: dev } } : { facingMode: { ideal: face } } }); if (!b.isConnected) return kill(n); s = n; v.srcObject = n; if (!v.isConnected) { v.className = "cam"; $(".view").append(v); } await v.play().catch(() => {});
      if (!list.length && face === "environment") list = lenses(await navigator.mediaDevices.enumerateDevices());
      if (!b.isConnected) return; if (list.length > 1) { const id = n.getVideoTracks()[0].getSettings().deviceId; k = Math.max(0, list.findIndex((d) => d.deviceId === id)); b.textContent = "換下一顆鏡頭"; say(box, `現在是：${list[k].label}（共 ${list.length} 個選項）`); } else { b.textContent = "重新打開"; say(box, "看清楚了就選結果。"); }
      setTimeout(() => { if (s === n && dark(v)) say(box, "畫面幾乎全黑。先確認鏡頭沒被遮住，還是黑的就選「有問題」。"); }, 1500);
    } catch (e) { if (b.isConnected) say(box, why(e, what)); } finally { busy = false; b.disabled = false; } };
  const b = btn(box, "打開鏡頭", () => go(list.length > 1 ? list[(k + 1) % list.length].deviceId : null)); }
function dark(v) { try { const c = document.createElement("canvas"); c.width = c.height = 16; const x = c.getContext("2d"); x.drawImage(v, 0, 0, 16, 16); const d = x.getImageData(0, 0, 16, 16).data; let t = 0; for (let i = 0; i < d.length; i += 4) t += d[i] + d[i + 1] + d[i + 2]; return t / (256 * 3) < 6; } catch (e) { return false; } }
/* ── 自動測：網路、喇叭＋麥克風、每顆鏡頭、定位；照片和聲音最後給人確認再記 ── */
const AUTO = ["net", "spk", "mic", "rear", "front", "gps"], nap = (ms) => new Promise((r) => setTimeout(r, ms));
const within = (p, ms) => Promise.race([p, nap(ms).then(() => { throw Error("逾時"); })]);
async function autoTest() {
    if (AUTO.some((i) => cur.res[i])) return main(); // 測過了又按到返回，不要重跑
    miss = {};
    draw(shell({ h: '<h1>自動測試中</h1><p class="m" id="tx"></p>' }), "auto"); $("#bk").onclick = back;
    const h = $("h1"), pass = {}, pics = [], live = () => h.isConnected; let s = null, ac = null, a = null, ear = null;
    const step = (id, t, x) => { if (!live()) return; app.querySelectorAll("video").forEach((o) => o.remove()); h.textContent = t; $("#tx").textContent = x || "拿著不動，不要遮到鏡頭。"; fly(id === "ear" ? "mic" : id, pass); };
    const off = () => { kill(s); s = null; if (a) { a.pause(); URL.revokeObjectURL(a.src); a = null; } if (ac && ac.state !== "closed") ac.close(); }; stop.push(off);
    // 要在按下的當下就先問感應器和開聲音，iPhone 才會放行
    const D = window.DeviceMotionEvent, ask = D && D.requestPermission ? D.requestPermission().catch(() => "") : Promise.resolve("granted");
    ac = new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); a = new Audio(tone());
    await ask; if (!live()) return;
    if (!cur.quick) { step("net", "正在測網路"); const [okNet] = await Promise.all([online(), nap(1200)]); if (okNet) pass.net = 1; } if (!live()) return;
    step("spk", "正在測喇叭和麥克風", "會放五個音，讓麥克風聽。");
    try {
      const n = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); if (!live()) return kill(n); s = n;
      const an = ac.createAnalyser(); an.fftSize = 4096; an.smoothingTimeConstant = 0; ac.createMediaStreamSource(s).connect(an); const buf = new Float32Array(an.frequencyBinCount);
      const listen = async (ms, F = TONES) => { const top = F.map(() => -200), end = Date.now() + ms; while (Date.now() < end && live()) { an.getFloatFrequencyData(buf); F.forEach((f, i) => { const k = Math.round((f * an.fftSize) / ac.sampleRate); for (let j = k - 2; j <= k + 2; j++) if (buf[j] > top[i]) top[i] = buf[j]; }); await nap(30); } return top; };
      await nap(300); const quiet = await listen(700); await within(a.play(), 3000); const loud = await listen(3300); a.pause();
      if (heard(quiet, loud)) pass.spk = pass.mic = 1;
      // 聽筒試量：先只在店裡版、只給數字，等真機對過（手指蓋住聽筒要有差）才放進 AUTO 自動記
      if (SHOP && !cur.quick && isIPhone(cur.model) && pass.spk && live()) { step("ear", "正在試聽筒"); await nap(300); const q = await listen(400, EAR), lv = []; for (const ch of [0, 1]) { if (!live()) return; URL.revokeObjectURL(a.src); a.src = side(ch); await within(a.play(), 3000); lv.push(await listen(1100, EAR)); a.pause(); await nap(250); } ear = twoSpk(q, ...lv); }
    } catch (e) {} kill(s); s = null; if (!live()) return;
    const look = async (c, name) => { const n = await within(navigator.mediaDevices.getUserMedia({ video: c }), 30000); if (!live()) { kill(n); return false; } kill(s); s = n; const v = document.createElement("video"); v.playsInline = v.muted = true; v.className = "peek"; app.querySelectorAll("video").forEach((o) => o.remove()); $(".ring").append(v); v.srcObject = n; await within(v.play(), 5000); await nap(1300);
      const k = document.createElement("canvas"); k.width = 720; k.height = Math.round((720 * v.videoHeight) / v.videoWidth) || 720; const x = k.getContext("2d"); x.drawImage(v, 0, 0, k.width, k.height); const d = x.getImageData(0, 0, k.width, k.height).data; let m = 0, q = 0, c2 = 0; for (let i = 0; i < d.length; i += 64) { const y = (d[i] + d[i + 1] + d[i + 2]) / 3; m += y; q += y * y; c2++; } m /= c2;
      const good = seen(m, Math.sqrt(Math.max(0, q / c2 - m * m))); pics.push([name, k.toDataURL("image/jpeg", 0.85), good]); kill(s); s = null; return good; };
    step("rear", "正在測後鏡頭");
    try { let all = await look({ facingMode: { ideal: "environment" } }, "後鏡頭"); const ls = live() ? lenses(await navigator.mediaDevices.enumerateDevices()) : [];
      if (ls.length > 1) { pics.length = 0; all = true; for (const [i, l] of ls.entries()) { if (!live()) return; step("rear", `正在測後鏡頭 ${i + 1} / ${ls.length}`); try { all = (await look({ deviceId: { exact: l.deviceId } }, l.label)) && all; } catch (e) { all = false; pics.push([l.label, "", false]); } } } if (all) pass.rear = 1; } catch (e) {}
    if (!live()) return; step("front", "正在測前鏡頭");
    try { if (await look({ facingMode: { ideal: "user" } }, "前鏡頭")) pass.front = 1; } catch (e) {}
    if (!live()) return; app.querySelectorAll("video").forEach((o) => o.remove());
    if (!cur.quick) { step("gps", "正在測定位", "只看抓不抓得到，位置不會存下來。"); try { await within(locate(), 30000); pass.gps = 1; } catch (e) {} }
    if (!live()) return; off(); ask3(pass, pics, ear);
}
// 手機判斷得出來的直接記；照片清不清楚、聲音有沒有破音，一張一張問人
function ask3(pass, pics, ear) {
  for (const i of ["net", "mic", "gps"]) if (pass[i]) cur.res[i] = { s: 1 }; cur.at = Date.now(); keep();
  for (const i of AUTO) if (!pass[i] && !(cur.quick && !QUICK.includes(i))) miss[i] = `剛剛自動測沒測成，不代表壞掉，再手動試一次。${i === "rear" ? ((l) => (l.length ? l.join("、") + "沒看到畫面。" : ""))(pics.filter((p) => !p[2] && p[0] !== "前鏡頭").map((p) => p[0])) : ""}`;
  const rear = pics.filter((p) => p[0] !== "前鏡頭"), front = pics.filter((p) => p[0] === "前鏡頭");
  const q = [...(pass.spk ? [["spk", "剛剛的聲音清楚嗎？", "沒有沙沙聲、破音，也不會太小聲。"]] : []), ...(pass.rear ? rear : []).map((p) => ["rear", `${p[0]}清楚嗎？`, "看有沒有黑點、模糊或晃動。", p]), ...(pass.front ? front : []).map((p) => ["front", "前鏡頭清楚嗎？", "看有沒有黑點、霧霧的。", p])], bads = [], redo = {};
  const go = () => { const x = q.shift(); if (!x) { const n = nextId(cur); return swap(n ? () => test(nextId(cur) || n, 1) : live); }
    const [id, t, d, p] = x, lastOf = !q.some((y) => y[0] === id);
    draw(frame(id, `<h1>${esc(t)}</h1><div class="stage"><p>${d}</p>${id === "spk" && ear ? `<p class="hint" id="er">聽筒試量：左 ${ear.l}、右 ${ear.r}，${ear.ok ? "兩顆分得出來" : "分不出來"}。還在試，不會記進報告。</p>` : ""}</div><div id="judge"><div class="row"><button class="btn ng" id="ng">有問題</button><button class="btn good" id="ok">清楚</button></div><button class="back sk" id="ag">${p ? "用鏡頭再看一次" : "再聽一次"}</button></div>`), "ask"); fly(id); $("#bk").onclick = back;
    if (p) { const m = document.createElement("img"); m.className = "cam"; m.src = p[1]; m.alt = p[0] + "拍到的畫面"; $(".view").append(m); }
    const say = (s) => { if (s === 2) redo[id] = 1; if (!s) bads.push([id, p && id === "rear" ? p[0] + "不清楚" : p ? "畫面不清楚" : "聲音不清楚"]);
      if (lastOf && !redo[id]) { const b = bads.filter((y) => y[0] === id).map((y) => y[1]); cur.res[id] = b.length ? { s: 0, note: b.join("、").slice(0, 80) } : { s: 1 }; cur.at = Date.now(); keep(); } go(); };
    $("#ok").onclick = () => say(1); $("#ng").onclick = () => say(0); $("#ag").onclick = () => say(2); };
  go();
}

/* 測試音：低到高五段。做成音檔播放，iPhone 開靜音也聽得到 */
function tone() { const L = 13230; return wav(L * TONES.length, 1, (i) => { const j = i % L; return Math.sin((2 * Math.PI * TONES[Math.floor(i / L)] * j) / 22050) * Math.min(1, j / 400, (L - j) / 1500) * 20000; }); }
function beeps() { const L = 11025; return wav(L * 2, 2, (i, ch) => { const j = i % L; return Math.floor(i / L) === ch && j < 7000 ? Math.sin((2 * Math.PI * 1000 * j) / 22050) * Math.min(1, j / 400, (7000 - j) / 1500) * 7000 : 0; }); }
// 只有一邊聲道有聲音（0 左、1 右），三個音一起放
function side(ch) { const n = 26460; return wav(n, 2, (i, c) => (c === ch ? EAR.reduce((t, f) => t + Math.sin((2 * Math.PI * f * i) / 22050), 0) * Math.min(1, i / 400, (n - i) / 1500) * 7000 : 0)); }
function wav(n, ch, f) { const R = 22050, N = n * ch, b = new DataView(new ArrayBuffer(44 + N * 2)), w = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
  w(0, "RIFF"); b.setUint32(4, 36 + N * 2, true); w(8, "WAVEfmt "); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, ch, true); b.setUint32(24, R, true); b.setUint32(28, R * 2 * ch, true); b.setUint16(32, 2 * ch, true); b.setUint16(34, 16, true); w(36, "data"); b.setUint32(40, N * 2, true);
  for (let i = 0; i < N; i++) b.setInt16(44 + i * 2, f(Math.floor(i / ch), i % ch), true);
  return URL.createObjectURL(new Blob([b.buffer], { type: "audio/wav" })); }

/* ── 報告 ── */
function report(r, saved, live) {
  const b = r.before, sc = scopeOf(r), all = itemsOf(r.model).filter((i) => sc.includes(i) || (b && b.res[i.id])), rows = [...all].sort((x, y) => { const o = (i) => (r.res[i.id] ? r.res[i.id].s : 2); return o(x) - o(y); }), d = b && diff(b.res, r.res), names = (a) => a.map((i) => itemOf(i, r.model).n).join("、");
  const note = (x, t) => (x && x.note ? `<small>${t || ""}${esc(x.note)}</small>` : "");
  const name = (i) => itemOf(i, r.model).n, probs = all.map((i) => i.id).filter((i) => r.res[i] && !r.res[i].s), none = ORDER.filter((i) => all.some((x) => x.id === i) && !r.res[i]), cmp = `<ul class="list ${b ? "cmp" : ""}">${b ? `<li class="th"><span></span><b>上次</b><b>這次</b></li>` : ""}${rows.map((i) => { const x = r.res[i.id], o = b && b.res[i.id]; return `<li><span>${itemOf(i.id, r.model).n}</span>${b ? `<b class="${cls(o)}">${word(o, i.id)}</b>` : ""}<b class="${cls(x)}">${word(x, i.id)}</b>${note(o, "上次：")}${note(x, b ? "這次：" : "")}</li>`; }).join("")}</ul>`;
  const link = location.origin + location.pathname + "?shop=1#r=" + encode(r), pub = location.origin + location.pathname + "#r=" + encode({ ...r, tag: "", dev: r.dev && publicDev(r.dev) });
  draw(`<div class="w report"><button class="back" id="bk" style="align-self:flex-start">返回</button><div class="head"><div><h1>手機檢測報告</h1><p class="m">${esc(nice(r.model))}${r.tag ? "　" + esc(r.tag) : ""}<br>${day(r.at)}</p></div>${LOGO}</div>
  <p class="sum">${summary(r.res, r.model, r.quick)}</p><p class="m">${r.quick ? "快速檢測，" : ""}測了 ${all.filter((i) => r.res[i.id]).length} 項，共 ${sc.length} 項${r.quick ? "。其他項目這次沒測" : ""}</p>${d ? `<p class="m">跟 ${day(b.at)} 那次比<br>${[d.fixed.length && "修好：" + names(d.fixed), d.worse.length && `<b class="bad">上次正常，現在有問題：${names(d.worse)}</b>`, d.still.length && "上次就有問題，現在還是：" + names(d.still)].filter(Boolean).join("<br>") || "都測過的項目沒有變化"}</p>` : ""}
  ${lockWarn(r)}
  ${probs.map((i) => `<div class="prob"><b>${name(i)}${i === "battery" && r.res[i].v ? "剩 " + r.res[i].v + "%" : "有問題"}</b>${r.res[i].note ? `<span>${esc(r.res[i].note)}</span>` : ""}${live ? `<button data-t="${i}">再測一次</button>` : ""}</div>`).join("")}
  ${b ? cmp : `${none.length ? `<details class="un" ${none.length <= 4 ? "open" : ""}><summary><span>沒測到，不代表壞掉</span><span>${none.length} 項</span></summary>${none.map((i) => `<div><span>${name(i)}${r.skip && r.skip[i] ? `<small>${esc(r.skip[i])}</small>` : ""}</span>${live ? `<button data-t="${i}">補測</button>` : ""}</div>`).join("")}</details>` : ""}${CAT.map(([n, a]) => { const g = a.filter((i) => r.res[i] && r.res[i].s); return g.length ? `<details><summary><span>${n}</span><span class="ok">${g.length} 項正常</span></summary>${g.map((i) => `<div><span>${name(i)}${r.res[i].note ? `<small>${esc(r.res[i].note)}</small>` : ""}</span><b class="ok">${word(r.res[i], i)}</b></div>`).join("")}</details>` : ""; }).join("")}`}
  ${r.dev ? `<h2>機身資料</h2>${devList(r.dev, SHOP)}${SHOP ? '<p class="m">傳給客人的報告只有 IMEI 末四碼，沒有序號、型號、啟用、尋找、零件狀態和重開機紀錄。</p>' : ""}` : ""}
  <p class="m" style="margin-top:14px">結果由操作的人判斷，記錄的是檢測當下的狀況。<br>CHIU189手機維修中心　<a href="tel:0905584846" style="color:inherit">0905-584-846</a></p>
  ${live && (r.tk || up) ? '<p class="m" id="up" role="status" style="margin-top:14px"></p>' : ""}<div id="qr"></div>
  ${SHOP ? `<div class="row"><button class="btn g" id="qb">給另一支手機掃</button><button class="btn" id="sv" ${saved ? "hidden" : ""}>存起來</button></div>` : ""}<div class="row"><button class="btn ${SHOP ? "g" : ""}" id="sh">傳送報告</button></div></div>`, "report");
  $("#bk").onclick = back; app.querySelectorAll("[data-t]").forEach((x) => (x.onclick = () => open(() => test(x.dataset.t))));
  if ($("#up")) { if (tested(cur) && cur.sent === sig(cur) && !box()[recId(cur)]) show("結果傳回店裡了。"); else { if (up) show(...up); push(); } }
  if (SHOP) { $("#sv").onclick = (e) => { const { before, ...x } = r, k = store(before ? r : x); e.target.textContent = k ? "存好了" : "存不進去，請改用傳送"; e.target.disabled = k; };
    $("#qb").onclick = () => { try { const q = qrcode(0, "L"); q.addData(link); q.make(); $("#qr").innerHTML = `<div class="qr">${q.createSvgTag({ cellSize: 4, margin: 2, scalable: true })}</div><p class="m" style="text-align:center">用店裡的手機掃，就能存成店裡的紀錄。</p>`; $("#qr").scrollIntoView({ block: "center" }); } catch (e) { $("#qr").innerHTML = '<p class="hint">備註太長，做不成 QR，請改用「傳送報告」。</p>'; } }; }
  $("#sh").onclick = async (e) => { const t = `${nice(r.model)} 檢測報告${r.quick ? "（快速）" : ""}：${summary(r.res, r.model, r.quick)}`; try { if (navigator.share) return await navigator.share({ title: "手機檢測報告", text: t, url: pub }); await navigator.clipboard.writeText(t + "\n" + pub); e.target.textContent = "已複製，可以貼給對方"; } catch (x) { if (x.name !== "AbortError") e.target.textContent = "傳不出去，請改用截圖"; } };
}

/* 打開報告連結 */
function boot() { views = []; const dm = location.hash.match(/^#d=([\w-]+)$/);
  if (dm) { let x = null; try { x = decodeDev(dm[1]); } catch (e) {} history.replaceState(null, "", location.pathname + location.search); if (!x) return broken("插線資料讀不完整，請在 Mac 再讀一次、重新掃。");
    // Mac 開了新的一筆（例如修好再驗）就不要自動接上午的結果，讓人選「加到正在測的這支」或重新開始
    if (cur && cur.dev && cur.dev.sn && cur.dev.sn === x.dev.sn && Date.now() - cur.at < 432e5 && !(x.tk && cur.tk && recId(x) !== recId(cur))) { addDev(cur, x.dev); cur.tk = x.tk || cur.tk; keep(); return home(); }
    history.pushState({ in: 1 }, ""); return start(x); }
  const m = location.hash.match(/^#r=([\w-]+)$/); if (!m) return home();
  try { const r = decode(m[1]); if (SHOP && !r.before) r.before = findBefore(recs, r); history.replaceState(null, "", location.pathname + location.search); history.pushState({ in: 1 }, ""); report(r); }
  catch (e) { history.replaceState(null, "", location.pathname + location.search); broken("連結可能沒有複製完整，請對方再傳一次。"); } }
function broken(t) { draw(`<div class="w"><h1>這個報告打不開</h1><p class="m" style="margin-top:8px">${t}</p><div class="row"><button class="btn" id="hm">回到檢測</button></div></div>`, "err"); $("#hm").onclick = home; }
addEventListener("hashchange", () => /^#[rd]=/.test(location.hash) && boot());
boot();
push();
})();
