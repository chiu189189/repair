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
  .sitefoot .sf-cols nav{display:grid;grid-template-columns:repeat(3,1fr);gap:0 10px;margin-bottom:6px}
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
      col('Repairs', [["screen.html","Screen"],["battery.html","Battery"],["charging.html","Charging port"],
                      ["camera.html","Camera"],["water.html","Water damage"],["board.html","Logic board"]]) +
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
  // 頁尾連結：「維修項目」「本店資訊」各一區，每排三個
  const col = (title, items) => '<nav><b>' + title + '</b>' +
    items.map(([href, name]) => '<a href="' + href + v + '">' + name + '</a>').join('') + '</nav>';
  const links = '<div class="sf-cols">' +
    col('維修項目', [["screen.html","換螢幕"],["battery.html","換電池"],["charging.html","充電孔"],
                    ["camera.html","相機鏡頭"],["water.html","泡水處理"],["board.html","主機板維修"]]) +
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
