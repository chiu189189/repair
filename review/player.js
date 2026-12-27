/* 看影片（12/26 用戶選 B：下面只留一顆「回秘書」）。秘書頁點「看影片」直接在頁內打開 → 那一下點擊讓 iPhone 准許出聲；
   從通知／LINE 開 play.html 沒有點擊，iPhone 只准靜音 → 多一顆「開聲音」。打不開或 10 秒沒載入才出現說明和 Safari。 */
(function () {
  var css = '.chp{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;box-sizing:border-box;background:#0a0a0a;color:#ededed;font:16px -apple-system,"PingFang TC",sans-serif;padding-top:env(safe-area-inset-top)}'
    + '.chp[open],div.chp{display:flex;flex-direction:column}.chp::backdrop{background:#0a0a0a}'
    + '.chp video{flex:1;width:100%;min-height:0;background:#000}'
    + '.chp-b{flex:none;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;padding:14px 16px calc(14px + env(safe-area-inset-bottom))}'
    + '.chp-b p{width:100%;margin:0;text-align:center;font-size:14px;line-height:1.5;color:#ff9a8f}'
    + '.chp-b button,.chp-b a{box-sizing:border-box;min-height:50px;padding:0 24px;border:1px solid #f6f4ef;border-radius:99px;background:#f6f4ef;color:#1a1a1a;font:600 16px -apple-system,"PingFang TC",sans-serif;display:inline-flex;align-items:center;gap:6px;text-decoration:none;cursor:pointer}'
    + '.chp-b .o{background:none;color:#ededed;border-color:#666}.chp-b [hidden]{display:none}.chp-b svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}';
  // 播放頁連結 → R2 影片網址；只收 R2。有片名（&j=）的是要審片，不歸這裡管
  function videoUrl(href) {
    var m = /play\.html#b=([\w-]+)$/.exec(href || ''), s, u = '';
    if (!m) return '';
    try { s = m[1].replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; u = atob(s); } catch (e) { return ''; }
    return isR2(u) ? u : '';
  }
  function isR2(u) { return /^https:\/\/[0-9a-f]{32}\.r2\.cloudflarestorage\.com\/[^\s"'<>]+$/.test(u); }
  function fill(host, u, onBack) {
    if (!document.getElementById('chpCss')) { var c = document.createElement('style'); c.id = 'chpCss'; c.textContent = css; document.head.appendChild(c); }
    host.className = 'chp';
    host.innerHTML = '<video controls playsinline webkit-playsinline preload="auto"></video><div class="chp-b"><p role="status" hidden></p>'
      + '<button type="button" class="bk"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>回秘書</button>'
      + '<button type="button" class="o snd" hidden>開聲音</button><a class="o saf" target="_blank" rel="noopener" hidden>改用 Safari 開</a></div>';
    var v = host.querySelector('video'), p = host.querySelector('p'), snd = host.querySelector('.snd'), saf = host.querySelector('.saf'), dead = false;
    saf.href = u;
    var say = function (t, safari) { p.textContent = t; p.hidden = !t; saf.hidden = !safari; };
    host.querySelector('.bk').onclick = onBack;
    snd.onclick = function () { v.muted = false; v.play(); };
    v.addEventListener('volumechange', function () { if (!v.muted) snd.hidden = true; });
    v.addEventListener('playing', function () { say(''); });
    v.addEventListener('error', function () {
      if (dead) return; snd.hidden = true; var c = v.error ? v.error.code : 0;
      say('影片打不開' + (c === 4 ? '：連結過期或格式不支援' : c === 2 ? '：網路斷了' : ''), true);
    });
    var tm = setTimeout(function () { if (!dead && v.readyState < 1 && !v.error) say('10 秒還沒載入，網路可能比較慢', true); }, 10000);
    v.src = u; v.muted = false;
    var go = v.play();
    if (go && go.catch) go.catch(function (e) {
      if (dead || !e || e.name !== 'NotAllowedError') return;      // 不准出聲 → 靜音播，給一顆「開聲音」
      v.muted = true; snd.hidden = !!v.error;
      v.play().catch(function (e2) { if (!dead && e2.name === 'NotAllowedError') { v.muted = false; snd.hidden = true; say('點影片中間的 ▶︎ 開始播放'); } });
    });
    return function () { dead = true; clearTimeout(tm); v.pause(); v.removeAttribute('src'); v.load(); };
  }
  function open(u) {
    var D = document.createElement('dialog'), html = document.documentElement, was = html.style.overflow, from = document.activeElement;
    D.setAttribute('aria-label', '看影片');
    ['touchstart', 'touchmove', 'touchend', 'keydown'].forEach(function (k) { D.addEventListener(k, function (e) { e.stopPropagation(); }, { passive: true }); });   // 拖進度條不要變成翻頁、下拉更新
    document.body.appendChild(D); D.showModal(); html.style.overflow = 'hidden';
    var stop = fill(D, u, function () { D.close(); });
    D.addEventListener('close', function () { stop(); html.style.overflow = was; D.remove(); if (from && from.isConnected && from.focus) from.focus({ preventScroll: true }); });
  }
  window.chPlayer = { fill: fill, isR2: isR2, videoUrl: videoUrl };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="play.html#b="]'); if (!a || a.closest('.chp') || e.metaKey || e.ctrlKey || e.shiftKey || !window.HTMLDialogElement) return;
    var u = videoUrl(a.getAttribute('href')); if (!u) return;       // 認不得的照原本開連結
    e.preventDefault(); e.stopPropagation(); open(u);
  }, true);
})();
