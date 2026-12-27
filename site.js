// 全站共用頁尾：店名→商號→聯絡→條款連結→商標聲明→版權。五個頁面都讀這支，改這裡就全部一起改。
const SITE = {
  SHOP: "CHIU189 手機維修中心",
  BIZ_NAME: "小邱通訊企業社",   // 商業登記名稱
  TAX_ID: "61065710",           // 統一編號：填了才會顯示
  EMAIL: "service@chiu189.com.tw", // 公司 email：網域開通後填，例如 "service@chiu189.com.tw"；空白就不顯示
  ADDRESS: "臺中市龍井區東海里遠東街189號",
  PHONE: "0905-584-846",
  V: 34,                        // 改版時加一，避免手機看到舊頁面
  GA_ID: "G-KX7S54506Z",                  // Google Analytics 4 評估 ID（G-XXXXXXX）；空白就不載入
};
// 2026-11-10：電腦沒有 LINE App，「帶好訊息」的連結（oaMessage）會被 LINE 轉到官網首頁，客人卡住。
// 電腦改開「加好友」頁（會顯示 QR Code，用手機掃）；手機、平板照舊直接開 LINE。
// 2026-12-10 客人從哪裡來：同一個分頁第一次進官網時記下來源（FB／IG／Threads／Google／LINE…），報價頁送匿名「src」計數，秘書頁成效顯示
window.chiu189Src = function(){
  try { var k = sessionStorage.getItem("chiu189_src"); if (k) return k; } catch (e) {}
  var s = "直接打開";
  try {
    var u = new URLSearchParams(location.search), ua = navigator.userAgent, us = (u.get("utm_source") || "").toLowerCase(), r = "";
    try { r = new URL(document.referrer).hostname.toLowerCase(); } catch (e) {}
    var self = r && r.replace(/^www\./, "") === location.hostname.replace(/^www\./, "");
    if (/threads/.test(us) || /Barcelona/i.test(ua) || /(^|\.)threads\.(net|com)$/.test(r)) s = "Threads";
    else if (/^(ig|instagram)/.test(us) || /Instagram/i.test(ua) || /(^|\.)instagram\.com$/.test(r)) s = "IG";
    else if (/^(fb|facebook)/.test(us) || /FBAN|FBAV|FB_IAB/i.test(ua) || /(^|\.)(facebook\.com|fb\.me|fb\.com)$/.test(r) || u.has("fbclid")) s = "FB";
    else if (/line/.test(us) || /\bLine\//i.test(ua) || /(^|\.)line\.me$/.test(r)) s = "LINE";
    else if (/google/.test(us) || u.has("gclid") || /(^|\.)google\./.test(r)) s = "Google";
    else if (self) s = "官網其他頁";
    else if (r) s = "其他網站";
  } catch (e) {}
  try { if (s !== "官網其他頁") sessionStorage.setItem("chiu189_src", s); } catch (e) {}
  return s;
};
window.chiu189Src();
window.lineUrl = function(u){
  var ua = navigator.userAgent;
  var phone = /Android|iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  return phone ? u : "https://line.me/R/ti/p/%40891llnje";
};
// 2026-11-08 全站排版：標題不留單一個字在第二行、段落最後一行不要只剩一兩個字；麵包屑「首頁」好按一點
(function(){
  const st = document.createElement("style");
  st.textContent = `h1,h2,h3{text-wrap:balance}
  p,li,dd,.lead,.sub{text-wrap:pretty}
  .crumb a{display:inline-block;padding:6px 4px 6px 0}`;
  document.head.appendChild(st);
})();
(function(){
  const el = document.getElementById("sitefoot");
  if(!el) return;

  const css = `
  .sitefoot{margin-top:16px;padding:18px 16px 16px;border-radius:14px;background:var(--card);border:1px solid var(--line);
    font-size:13px;color:var(--muted);line-height:1.6}
  .sitefoot .sf-name{font-weight:700;font-size:15px;color:var(--accent-text,var(--accent))}
  .sitefoot .sf-line{margin:3px 0 0}
  .sitefoot .sf-line a{color:var(--ink);text-decoration:none}
  .sitefoot .sf-cols{margin:14px 0 0;padding:12px 0 10px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
  .sitefoot.compact .sf-cols{margin:0;padding:0 0 10px;border-top:0}
  .sitefoot .sf-cols nav{display:grid;grid-template-columns:repeat(2,1fr);gap:0 10px;margin-bottom:6px}
  @media (min-width:700px){.sitefoot .sf-cols nav{grid-template-columns:repeat(4,1fr)}}
  .sitefoot .sf-cols b{grid-column:1/-1;margin-bottom:2px;font-size:12px;font-weight:600;color:var(--muted);letter-spacing:.05em}
  .sitefoot .sf-cols a{padding:5px 0;color:var(--ink);text-decoration:none;font-size:14px;line-height:1.4;white-space:nowrap}
  .sitefoot .sf-biz{margin:12px 0 0;font-size:13px;font-weight:600;color:var(--ink)}
  .sitefoot .sf-biz span{font-weight:400;color:var(--muted)}
  .sitefoot .sf-tm{margin:6px 0 0;font-size:11.5px;line-height:1.65;color:color-mix(in srgb,var(--muted) 78%,transparent)}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const v = "?v=" + SITE.V;
  // 2026-11-16 英文版（/en/）：頁尾換英文；服務條款、隱私權政策只有中文，連回上一層
  if(/^en/i.test(document.documentElement.lang)){
    const tel = "+886905584846";
    const col = (title, items) => '<nav><b>' + title + '</b>' +
      items.map(([href, name]) => '<a href="' + href + v + '">' + name + '</a>').join('') + '</nav>';
    const links = '<div class="sf-cols">' +
      col('Shop info', [["about.html","About us"],["faq.html","FAQ"],["../terms.html","Terms (中文)"],["../privacy.html","Privacy (中文)"]]) +
    '</div>';
    const tail = '<p class="sf-biz">© ' + new Date().getFullYear() + ' ' + SITE.BIZ_NAME + '</p>' +
      '<p class="sf-tm">Apple, iPhone and iPad are trademarks of Apple Inc., registered in the U.S. and other countries. Other brand names belong to their respective owners. ' +
      'We are an independent repair shop and not an Apple Authorized Service Provider; brand and model names are used only to describe compatible devices.</p>';
    if(document.getElementById("foot") || document.querySelector("table.biz")){
      el.classList.add("compact");
      el.innerHTML = links + tail; return;
    }
    el.innerHTML = '<div class="sf-name">CHIU189 Phone Repair Center</div>' +
      '<p class="sf-line">No. 189, Yuandong St., Longjing Dist., Taichung 434</p>' +
      '<p class="sf-line">Phone <a href="tel:' + tel + '">' + SITE.PHONE + '</a>' +
        (SITE.EMAIL ? '｜<a href="mailto:' + SITE.EMAIL + '">' + SITE.EMAIL + '</a>' : '') + '</p>' + links + tail;
    return;
  }
  const tel = SITE.PHONE.replace(/[^\d+]/g, "");
  // 頁尾連結：只留「本店資訊」（2026-12-01 用戶：維修項目跟首頁卡片、維修頁按鈕重複，且看不出可以按）
  const col = (title, items) => '<nav><b>' + title + '</b>' +
    items.map(([href, name]) => '<a href="' + href + v + '">' + name + '</a>').join('') + '</nav>';
  const links = '<div class="sf-cols">' +
    col('本店資訊', [["about.html","關於本店"],["faq.html","常見問題"],["terms.html","服務條款"],["privacy.html","隱私權政策"]]) +
  '</div>';
  // 2026-11-18：商號＋統編＋© 合成一行，商標聲明縮小變淡
  const tail = '<p class="sf-biz">© ' + new Date().getFullYear() + ' ' + SITE.BIZ_NAME +
      (SITE.TAX_ID ? ' <span>・統編 ' + SITE.TAX_ID + '</span>' : '') + '</p>' +
    '<p class="sf-tm">Apple、iPhone、iPad 是 Apple Inc. 在美國及其他國家的註冊商標，其他品牌名稱為各該公司所有。' +
    '本店為獨立維修店，並非 Apple 授權服務供應商；網站上的品牌與型號僅用來說明適用機型。</p>';

  // 維修價目、舊機回收上面已經有地址電話卡片 → 這裡只放連結、商號、聲明，不重複
  // 頁面上已經有店家資訊表（首頁、關於本店）也一樣只放簡短版
  if(document.getElementById("foot") || document.querySelector("table.biz")){
    el.classList.add("compact");
    el.innerHTML = links + tail;
    return;
  }
  el.innerHTML =
    '<div class="sf-name">' + SITE.SHOP + '</div>' +
    '<p class="sf-line">' + SITE.ADDRESS + '</p>' +
    '<p class="sf-line">電話 <a href="tel:' + tel + '">' + SITE.PHONE + '</a>' +
      (SITE.EMAIL ? '｜<a href="mailto:' + SITE.EMAIL + '">' + SITE.EMAIL + '</a>' : '') + '</p>' +
    links + tail;
})();

// Google Analytics 4：統計瀏覽，並記錄客人點「打電話」「LINE」的次數
(function(){
  if(!SITE.GA_ID) return;
  // 2026-11-10 速度優化：網頁顯示完、客人開始滑或點（最晚 4 秒）才載入 GA，不跟網頁搶速度；之前的事件會排隊補送
  let gaOn = false;
  function loadGA(){ if(gaOn) return; gaOn = true;
    const s = document.createElement("script"); s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + SITE.GA_ID; document.head.appendChild(s); }
  ["scroll","touchstart","pointerdown","keydown"].forEach(ev => addEventListener(ev, loadGA, {once:true, passive:true}));
  addEventListener("load", () => setTimeout(loadGA, 4000));
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  gtag("js", new Date()); gtag("config", SITE.GA_ID);
  document.addEventListener("click", function(e){
    const a = e.target.closest && e.target.closest("a[href]"); if(!a) return;
    const h = a.getAttribute("href");
    // LINE 按鈕是用 JS 跳轉（href="#"），用 id／data-line 認出來
    if(a.matches("[data-line],#lineBtn,#lineAdd,#line,#fLine")){ gtag("event", "click_line", { link_url: "line", page: location.pathname }); return; }
    if(h.indexOf("tel:") === 0) gtag("event", "click_phone", { link_url: h, page: location.pathname });
    else if(/line\.me|lin\.ee/.test(h)) gtag("event", "click_line", { link_url: h, page: location.pathname });
    else if(/maps\.app\.goo\.gl|google\.[^/]+\/maps/.test(h)) gtag("event", "click_map", { link_url: h, page: location.pathname });
  }, true);
})();

// 2026-11-10：首頁地圖點了才載入（Google 地圖很肥，會拖慢首頁）
document.addEventListener("click", function(e){
  const b = e.target.closest && e.target.closest(".mapph"); if(!b) return;
  const f = document.createElement("iframe");
  f.className = "map"; f.title = /^en/i.test(document.documentElement.lang) ? "Map of CHIU189 Phone Repair Center" : "CHIU189 手機維修中心地圖"; f.referrerPolicy = "no-referrer-when-downgrade";
  f.src = b.dataset.src; b.replaceWith(f);
});
/* 2026-11-29 維修價目／舊機回收／關於本店／英文常見問題頁原本沒有 LINE・電話・導航，這裡自動補上（樣式在 top.css，跟其他頁一樣懸浮在右下） */
(function(){
  if(document.querySelector(".bar:not(#bar)") || !document.querySelector(".top .nav")) return;
  const path = location.pathname, en = /^en/i.test(document.documentElement.lang);
  const kind = /recycle/.test(path) ? "recycle" : /quote|about|faq/.test(path) ? "quote" : ""; if(!kind) return;
  const msg = en ? (kind==="recycle" ? "Hi, I'd like to ask about trading in my phone.\nModel:\nCondition:" : "Hi, I'd like to book a repair.\nModel:\nProblem:")
                 : (kind==="recycle" ? "我想詢問舊機回收\n型號：\n狀況：" : "我想預約維修\n型號：\n問題：");
  const bar = document.createElement("div"); bar.className = "bar fab";
  bar.innerHTML = '<a class="line" href="#" data-line>' + (en ? "LINE" : "LINE 預約") + '</a>'
    + '<a href="tel:' + (en ? "+886905584846" : "0905584846") + '">' + (en ? "Call" : "電話") + '</a>'
    + '<a href="https://maps.app.goo.gl/GdYtfryHyToNYyn66" target="_blank" rel="noopener">' + (en ? "Map" : "導航") + '</a>';
  bar.querySelector("[data-line]").onclick = function(e){ e.preventDefault();
    location.href = (window.lineUrl||String)("https://line.me/R/oaMessage/" + encodeURIComponent("@891llnje") + "/?" + encodeURIComponent(msg)); };
  document.body.appendChild(bar);
})();
/* 2026-11-29 手機版右下懸浮鈕（LINE／電話／導航）：滑動時變淡縮到旁邊、停下來恢復；滑到頁尾資訊區就收起來，不擋字 */
(function(){
  const bar = document.querySelector(".bar:not(#bar)"); if(!bar) return;
  let t = 0;
  addEventListener("scroll", function(){
    document.body.classList.add("fab-move"); clearTimeout(t);
    t = setTimeout(function(){ document.body.classList.remove("fab-move"); }, 700);
  }, {passive:true});
  const foot = document.getElementById("sitefoot") || document.querySelector("footer");
  if(foot && "IntersectionObserver" in window){
    new IntersectionObserver(function(es){ document.body.classList.toggle("fab-foot", es[0].isIntersecting); }).observe(foot);
  }
})();
// 2026-12-01 頂端活動條（12 月換電池 999）：改 PROMO 就能換活動；START～END 以外自動不顯示；客人按 ✕ 這次瀏覽不再出現
(function(){
  const PROMO = {
    ID: "battery999-202612",
    START: "2026-12-01T00:00:00+08:00",
    END: "2026-12-31T23:59:59+08:00",
    LINK: "battery.html",               // 中英文版都有 battery.html
    TAG: "12月限定", TAG_EN: "Dec only",
    PRICE: "999",
    TITLE: 'iPhone 11～15 <em>換電池</em>', TITLE_EN: 'iPhone 11–15 <em>battery</em>',
    SUB: "數量有限，先傳 LINE 卡位", SUB_EN: "Limited stock — message us on LINE to reserve",   // 電腦版才顯示
    CTA: "看活動詳情 ›", CTA_EN: "See details ›",                                            // 電腦版才顯示
  };
  const now = Date.now(), start = new Date(PROMO.START).getTime(), end = new Date(PROMO.END).getTime();
  const dropSlot = function(){ const t = document.getElementById("pbslot"); if (t) t.remove(); };   // 2026-12-22 活動條不出現時也拿掉 <head> 先留的空位
  if (!(now >= start && now <= end)) { dropSlot(); return; }   // 日期打錯（NaN）也不顯示
  const en = /^en/i.test(document.documentElement.lang);
  // 2026-12-01：活動條「看活動詳情」和 Google 商家優惠貼文都連到 battery.html → 那頁標題上面放活動說明（跟活動條同時間消失；客人關掉活動條也照樣顯示）
  const DETAIL = {
    // 用戶 12/1 選 B 款（價格大字）：999 最醒目、原價劃線
    TAG: "12 月限定", TAG_EN: "December only",
    T: "iPhone 11～15 換電池", T_EN: "iPhone 11–15 battery",
    WAS: "原價 1,100～1,500", WAS_EN: "Normally 1,100–1,500",
    SUB: "全系列副廠電池（含 mini／Plus／Pro／Pro Max）", SUB_EN: "Aftermarket battery, every model (incl. mini / Plus / Pro / Pro Max)",
    LI: ["📅 12/1～12/31", "⏱ 現場更換約 30～90 分鐘", "🛡 保固 90 天"],
    LI_EN: ["📅 Dec 1 – Dec 31", "⏱ About 30–90 min, in shop", "🛡 90-day warranty"],
    NOTE: "副廠電池不顯示健康度・數量有限，先 LINE 留電池", NOTE_EN: "Aftermarket batteries don’t show battery health · Limited stock, hold one on LINE",
    MSG: "我想換 12 月 999 電池\n型號：", MSG_EN: "I'd like the December NT$999 battery\nModel:",
  };
  const host = /(^|\/)battery\.html$/.test(location.pathname) && document.querySelector(".wrap > header");
  if (host) {
    const s2 = document.createElement("style");
    s2.textContent = `.promo-card{border:2px solid #ff7a00 !important;background:linear-gradient(160deg,rgba(255,138,0,.10),transparent 60%),var(--card) !important}
    .promo-card{margin:0 0 18px !important}
    .promo-card .ptag{display:inline-block;background:#ff7a00;color:#fff;font-size:12px;font-weight:800;padding:3px 10px;border-radius:99px}
    .promo-card h2{margin:8px 0 0;font-size:19px}
    .promo-card .pp{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px}
    .promo-card .pp b{font-size:44px;font-weight:900;color:#e0281e;letter-spacing:-.02em;line-height:1.15}.promo-card .pp b small{font-size:20px;margin-right:2px}
    .promo-card .pp s{color:var(--muted);font-size:14px;white-space:nowrap}
    .promo-card .psub{font-size:13.5px !important;color:var(--muted);margin:2px 0 10px !important}
    .promo-card ul{list-style:none;padding:0;margin:0;font-size:15px;line-height:1.9}.promo-card li{margin:0;display:flex;align-items:center}.promo-card li i{font-style:normal;flex:none;width:22px;margin-right:6px;text-align:center}
    .promo-card .pn{font-size:13px !important;color:var(--muted);margin:8px 0 0 !important}`;
    document.head.appendChild(s2);
    const c = document.createElement("section");
    c.className = "card cta promo-card"; c.id = "promo";
    const L = k => DETAIL[en ? k + "_EN" : k];
    c.innerHTML = `<span class="ptag">${L("TAG")}</span><h2>${L("T")}</h2><div class="pp"><b><small>NT$</small>${PROMO.PRICE}</b><s>${L("WAS")}</s></div>`
      + `<p class="psub">${L("SUB")}</p><ul>${L("LI").map(x => "<li>" + x.replace(/^(\S+) /, "<i>$1</i>") + "</li>").join("")}</ul><p class="pn">${L("NOTE")}</p>`
      + `<div class="btns"><a class="ln" href="#" data-line>${en ? "💬 Hold a battery on LINE" : "💬 LINE 留電池"}</a><a class="pri" href="quote.html">${en ? "See prices →" : "查機型價目 →"}</a></div>`;
    host.before(c);
    // 頁面自己的 LINE 按鈕程式在 site.js 後面才跑、會蓋掉 onclick → 等它跑完再綁活動版訊息
    const ln = c.querySelector("[data-line]");
    const bind = function(){ ln.onclick = function(e){ e.preventDefault();
      location.href = (window.lineUrl || String)("https://line.me/R/oaMessage/" + encodeURIComponent("@891llnje") + "/?" + encodeURIComponent(en ? DETAIL.MSG_EN : DETAIL.MSG)); }; };
    if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", bind); else setTimeout(bind, 0);
  }
  try { if (sessionStorage.getItem("promo_x_" + PROMO.ID)) { dropSlot(); return; } } catch (e) {}
  const st = document.createElement("style");
  st.textContent = `
  .pb{position:relative;line-height:1.35;color:#fff;background:linear-gradient(100deg,#0a1f3d 0%,#12345f 60%,#1a4a85 100%);font-family:system-ui,-apple-system,"PingFang TC",sans-serif;overflow:hidden}
  .pb::after{content:"";position:absolute;right:-40px;top:-40px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle,rgba(255,138,0,.28),transparent 70%);pointer-events:none}
  .pb a.go{display:flex;align-items:center;gap:12px;color:inherit;text-decoration:none;max-width:820px;margin:0 auto;padding:10px 46px 10px 14px}
  .pb .bd{flex:none;display:flex;flex-direction:column;align-items:center;background:linear-gradient(160deg,#ffa133,#ff7a00);border-radius:12px;padding:5px 10px 4px;box-shadow:0 3px 10px rgba(255,122,0,.35);line-height:1}
  .pb .bd small{font-size:10px;font-weight:700;letter-spacing:.08em}
  .pb .bd b{font-size:26px;font-weight:900;letter-spacing:-.02em;margin-top:2px}
  .pb .bd b i{font-style:normal;font-size:14px;vertical-align:top;margin-right:1px;position:relative;top:3px}
  .pb .tx{flex:1;min-width:0}
  .pb .t1{display:block;font-size:15px;font-weight:800;letter-spacing:.02em}.pb .t1 em{font-style:normal;color:#ffb35c}
  .pb .cd{display:flex;align-items:center;gap:4px;margin-top:5px;font-size:11px;color:#c9d6ea;font-variant-numeric:tabular-nums;white-space:nowrap}
  .pb .cd span{background:rgba(255,255,255,.14);color:#fff;font-weight:800;font-size:13px;border-radius:5px;padding:2px 5px;min-width:22px;text-align:center}
  .pb .ar{flex:none;font-size:22px;color:#ffb35c;font-weight:700}
  .pb .x{position:absolute;right:6px;top:50%;transform:translateY(-50%);z-index:1;width:32px;height:32px;border:0;border-radius:50%;background:rgba(255,255,255,.1);color:#fff;font-size:14px;line-height:32px;padding:0;cursor:pointer}
  .pb .sub,.pb .cta{display:none}
  /* 電腦版：左邊對齊下面選單的 CHIU189、倒數和按鈕靠右，整條撐開 */
  @media (min-width:900px){
    .pb a.go{max-width:1200px;padding:14px 72px 14px 24px;gap:20px}
    .pb .bd{padding:7px 14px 6px;border-radius:14px}.pb .bd small{font-size:12px}.pb .bd b{font-size:32px}
    .pb .tx{display:flex;align-items:center;gap:28px}
    .pb .t1{font-size:22px}.pb .sub{display:block;font-size:13px;font-weight:500;color:#c9d6ea;margin-top:3px;letter-spacing:0}
    .pb .cd{margin:0 0 0 auto;font-size:14px}.pb .cd span{font-size:18px;padding:4px 9px;min-width:34px;border-radius:7px}
    .pb .ar{display:none}
    .pb .cta{display:block;flex:none;background:linear-gradient(160deg,#ffa133,#ff7a00);color:#fff;font-weight:800;font-size:15px;border-radius:99px;padding:10px 22px;box-shadow:0 3px 10px rgba(255,122,0,.35)}
  }`;
  document.head.appendChild(st);
  const d = document.createElement("div");
  d.className = "pb";
  d.innerHTML = `<a class="go" href="${PROMO.LINK}"><span class="bd"><small>${en ? PROMO.TAG_EN : PROMO.TAG}</small><b><i>$</i>${PROMO.PRICE}</b></span>`
    + `<span class="tx"><span><span class="t1">${en ? PROMO.TITLE_EN : PROMO.TITLE}</span><span class="sub">${en ? PROMO.SUB_EN : PROMO.SUB}</span></span><span class="cd"></span></span>`
    + `<span class="ar">›</span><span class="cta">${en ? PROMO.CTA_EN : PROMO.CTA}</span></a>`
    + `<button class="x" type="button" aria-label="${en ? "Close" : "關閉"}">✕</button>`;
  document.body.prepend(d);
  d.querySelector(".x").onclick = function(){ d.remove(); try { sessionStorage.setItem("promo_x_" + PROMO.ID, 1); } catch (e) {} };
  const cd = d.querySelector(".cd"), p = n => String(n).padStart(2, "0");
  (function tick(){
    const ms = end - Date.now();
    if (!d.isConnected) return;               // 客人按 ✕ 後停止倒數
    if (ms <= 0) { d.remove(); return; }
    const D = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
    cd.innerHTML = (en ? "Ends in " : "倒數 ") + `<span>${D}</span>${en ? "d" : "天"} <span>${p(h)}</span>:<span>${p(m)}</span>:<span>${p(s)}</span>`;
    setTimeout(tick, 1000 - (Date.now() % 1000));
  })();
  // 2026-12-22 切頁不跳（用戶錄影：切頁時閃一下）：活動條是頁面畫完才補上 → 記下高度，下一頁 <head> 先在 body 最上面留同樣高的空位，活動條出來再拿掉（倒數字填好後才量）
  try { const k = (en ? "e" : "") + (innerWidth >= 900 ? "d" : "m"), o = JSON.parse(localStorage.getItem("pb_slot") || "{}");
    if (o.id !== PROMO.ID) { o.m = o.d = o.em = o.ed = 0; }
    o.id = PROMO.ID; o.end = end; o[k] = Math.round(d.getBoundingClientRect().height);
    localStorage.setItem("pb_slot", JSON.stringify(o)); } catch (e) {}
  dropSlot();
})();
// 2026-12-24 往下拉更新：iPhone 從主畫面圖示開官網時沒有內建的下拉更新，這裡補上。
// 只在主畫面圖示模式作用（navigator.standalone 只有 iPhone／iPad 有）；Safari、LINE、Android 都不跑，不會更新兩次。只聽手勢、不擋捲動。
(function(){
  if (navigator.standalone !== true) return;
  const en = /^en/i.test(document.documentElement.lang), NEED = 120;   // 手指往下拉 120px 才算
  const T = en ? ["Pull to refresh", "Release to refresh", "Refreshing…", "No internet connection"] : ["往下拉更新", "放開就更新", "更新中…", "目前沒有網路"];
  const st = document.createElement("style");
  st.textContent = `#ptr{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 10px);z-index:30;display:flex;align-items:center;gap:8px;height:38px;padding:0 15px 0 12px;border-radius:99px;background:#fff;color:#444;border:1px solid rgba(0,0,0,.1);box-shadow:0 4px 14px rgba(0,0,0,.14);font-size:14px;font-weight:700;white-space:nowrap;transform:translateX(-50%);opacity:0;pointer-events:none;transition:opacity .2s}
  #ptr svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
  #ptr.ready{color:#8a6420}#ptr.busy svg{animation:ptrspin .9s linear infinite}
  @keyframes ptrspin{to{transform:rotate(360deg)}}`;
  document.head.appendChild(st);
  const el = document.createElement("div");
  el.id = "ptr"; el.setAttribute("role", "status");
  el.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/></svg><span></span>';
  document.body.appendChild(el);
  const txt = el.querySelector("span"), ico = el.querySelector("svg");
  let x0 = 0, y0 = 0, dist = 0, mode = "no", busy = false;
  const hide = () => { el.style.opacity = 0; el.classList.remove("ready", "busy"); };
  // 3D 開場還在、正在打字或選選單、裡面捲到一半的框：不算
  const skip = t => {
    if (document.getElementById("it") || (t.closest && t.closest("input,textarea,select,[contenteditable]"))) return true;
    for (let n = t; n && n !== document.body; n = n.parentElement) if (n.scrollTop > 0) return true;
    return false;
  };
  const on = (n, f) => document.addEventListener(n, f, { passive: true });
  on("touchstart", e => {
    dist = 0;
    if (busy) return;
    if (mode === "pull") hide();
    mode = e.touches.length > 1 || window.scrollY > 0 || skip(e.target) ? "no" : "";
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
  });
  on("touchmove", e => {
    if (busy || mode === "no") return;
    const dx = e.touches[0].clientX - x0, dy = e.touches[0].clientY - y0;
    if (!mode) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      mode = dy > Math.abs(dx) && window.scrollY <= 0 ? "pull" : "no";
      if (mode === "no") return;
    }
    dist = window.scrollY > 0 ? 0 : Math.max(0, dy);
    const ok = dist >= NEED;
    el.classList.toggle("ready", ok);
    txt.textContent = T[ok ? 1 : 0];
    el.style.opacity = Math.min(1, dist / 70);
    ico.style.transform = `rotate(${Math.min(dist, NEED) * 2.5}deg)`;
  });
  on("touchend", () => {
    if (busy || mode !== "pull") return;
    mode = "no";
    if (dist < NEED) return hide();
    ico.style.transform = ""; el.style.opacity = 1;
    if (navigator.onLine === false) { txt.textContent = T[3]; setTimeout(hide, 1500); return; }
    busy = true; el.classList.add("busy"); txt.textContent = T[2];
    setTimeout(() => location.reload(), 250);
  });
  on("touchcancel", () => { if (!busy) { mode = "no"; hide(); } });
  window.addEventListener("pageshow", e => { if (e.persisted) { busy = false; mode = "no"; hide(); } });
})();
