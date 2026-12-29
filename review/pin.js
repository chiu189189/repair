// 秘書密碼畫面（2026-12-29 用戶：跟收銀台一樣有質感）。秘書頁 index.html、審片 shen.html 共用；樣子照 pos/index.html 的 loginSheet／pinFly。
// PinSheet.ask({ why, note, cancel }) → 等到按登入才回傳 6 位數（cancel:true 才有「先不用」，按了回傳 ''）；畫面停在「確認中…」，
// 確認完由呼叫的人收：對了 PinSheet.close()，錯了再 ask({ why }) 一次。同時好幾個地方要密碼，只會開一個。
(function () {
  var GEMS = [
    '<rect x="13" y="5" width="22" height="38" rx="5"/><path d="M21 10h6"/>',
    '<rect x="6" y="15" width="32" height="18" rx="4"/><path d="M42 21v6M23 18l-5 7h7l-5 6"/>',
    '<rect x="13" y="13" width="22" height="22" rx="3"/><rect x="20" y="20" width="8" height="8" rx="1"/><path d="M19 13V6M29 13V6M19 42v-7M29 42v-7M13 19H6M13 29H6M42 19h-7M42 29h-7"/>',
    '<rect x="12" y="5" width="24" height="38" rx="4"/><path d="M36 14l-9 5 4 6-10 4 2 7-6 7"/>',
    '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="9"/><path d="M20 23a5 5 0 0 1 4-4"/>',
    '<g transform="rotate(45 24 24)"><rect x="18" y="1" width="12" height="20" rx="5"/><path d="M24 7v8M24 21v17M21 38h6l-1 8h-4z"/></g>',
    '<path d="M17 5h14v13H17zM21 9v3M27 9v3M14 18h20v8a7 7 0 0 1-7 7h-6a7 7 0 0 1-7-7zM24 33v10"/>',
    '<path d="M24 5l16 6v12c0 10-7 16-16 20C15 39 8 33 8 23V11zM17 24l5 5 9-10"/>'
  ];
  var CSS = '#pinDlg{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:16px;border:0;overflow:hidden;background:#f6f5f2;color:#1c1c1e;color-scheme:light;' +
    'font:15px/1.5 -apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif;-webkit-tap-highlight-color:transparent}' +
    '#pinDlg[open]{display:flex;align-items:center;justify-content:center}' +
    '#pinDlg::before{content:"";position:absolute;top:0;left:0;right:0;height:env(safe-area-inset-top);background:#0a0a0a}' +   // 主畫面 App 上緣的時間是白字，墊黑底才看得到（跟秘書頁一樣）
    '#pinDlg *{box-sizing:border-box}' +
    '#pinDlg form{width:100%;max-width:360px;margin:0;padding:16px;background:#fff;border:1px solid #e4e2dc;border-radius:18px;text-align:center}' +
    '#pinDlg .pg{display:flex;justify-content:center;gap:10px;margin:0 0 12px;pointer-events:none}' +
    '#pinDlg .pg svg{width:22px;height:22px;fill:none;stroke:#A6843F;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
    '#pinDlg .pe{font-size:13px;font-weight:700!important;letter-spacing:.05em;color:#A6843F}' +
    '#pinDlg h2{font-size:20px;font-weight:700!important;line-height:1.5;letter-spacing:normal;margin:6px 0 14px;color:inherit}' +
    '#pinDlg input{display:block;width:100%;margin:0;padding:11px 12px;border:1px solid #e4e2dc;border-radius:10px;background:#f6f5f2;color:inherit;font:inherit;font-size:24px;letter-spacing:.4em;text-align:center}' +
    '#pinDlg input:focus{outline:2px solid #A6843F;outline-offset:0}' +
    '#pinDlg .pm{margin:10px 0;min-height:20px;font-size:13px;color:#6b6b70}' +
    '#pinDlg .pm.bad{color:#b3261e}' +
    '#pinDlg button{display:block;width:100%;margin:0;padding:13px;border:0;border-radius:12px;background:#A6843F;color:#1E1B14;font:inherit;font-weight:700!important;font-size:16px;cursor:pointer}' +
    '#pinDlg button:disabled{opacity:.5}' +
    '#pinDlg .px{margin-top:6px;padding:10px;background:none;color:#6b6b70;font-weight:500!important;font-size:15px}' +
    '#pinDlg [hidden]{display:none}' +
    '#pinDlg .pn{margin:12px 0 0;font-size:11px;color:#6b6b70}';
  var D, wait = null, done = null, canX = false;
  var $ = function (s) { return D.querySelector(s); };
  function build() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    D = document.createElement('dialog'); D.id = 'pinDlg'; D.setAttribute('aria-labelledby', 'pinH');
    D.innerHTML = '<form novalidate><div class="pg" aria-hidden="true">' + GEMS.map(function (p) { return '<svg viewBox="0 0 48 48">' + p + '</svg>'; }).join('') + '</div>' +
      '<div class="pe">CHIU189 私人秘書</div><h2 id="pinH">輸入秘書密碼</h2>' +
      '<input type="password" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="••••••" aria-labelledby="pinH" aria-describedby="pinM">' +
      '<div class="pm" id="pinM" role="status"></div><button type="submit">登入</button><button type="button" class="px" hidden>先不用</button><p class="pn" hidden></p></form>';
    document.body.appendChild(D);
    $('form').addEventListener('submit', function (e) {
      e.preventDefault(); if (!wait) return;
      var v = $('input').value.trim();
      if (!/^\d{6}$/.test(v)) { say('請輸入 6 位數字', 1); $('input').focus(); return; }
      busy(true); say('確認中…'); finish(v);
    });
    $('.px').addEventListener('click', cancel);
    D.addEventListener('cancel', function (e) { e.preventDefault(); if (canX && wait) cancel(); });
    D.addEventListener('close', function () { if (!wait) return; if (canX) finish(''); else D.showModal(); });   // 電腦連按兩次 Esc 會硬關：不能取消的就再打開
  }
  function say(t, bad) { $('.pm').textContent = t || ''; $('.pm').classList.toggle('bad', !!bad); }
  function busy(on) { $('button').disabled = on; $('input').readOnly = on; $('.px').hidden = on || !canX; }
  function finish(v) { var f = done; wait = done = null; f(v); }
  function cancel() { finish(''); close(); }
  function close() { if (D && D.open && !wait) { D.close(); $('input').value = ''; } }
  // 小圖從四周飛進來排好、密碼框浮上來，約 1 秒；動畫中照樣能點能打
  function fly() {
    var panel = $('form'), ease = 'cubic-bezier(.22,.8,.2,1)', W = innerWidth, H = innerHeight;
    if (!panel.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var gems = [].slice.call($('.pg').children), at = gems.map(function (g) { return g.getBoundingClientRect(); });
    panel.animate([{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: ease, fill: 'backwards' });
    gems.forEach(function (g, i) {
      var r = at[i], a = (i + .5) / gems.length * Math.PI * 2;
      var x = W / 2 + Math.cos(a) * Math.min(W * .4, 300) - r.left - r.width / 2, y = H / 2 + Math.sin(a) * H * .38 - r.top - r.height / 2;
      g.animate([{ opacity: 0, transform: 'translate(' + x + 'px,' + y + 'px) scale(2.4) rotate(' + (i % 2 ? 70 : -70) + 'deg)' }, { opacity: 1, offset: .3 }, { opacity: 1, transform: 'none' }],
        { duration: 850, delay: i * 35, easing: ease, fill: 'backwards' });
    });
  }
  function ask(o) {
    o = o || {};
    if (wait) return wait;
    if (!D) build();
    wait = new Promise(function (ok) { done = ok; });
    canX = !!o.cancel;
    $('input').value = ''; busy(false); say(o.why, 1);
    $('.pn').textContent = o.note || ''; $('.pn').hidden = !o.note;
    if (!D.open) { D.showModal(); fly(); }
    setTimeout(function () { if (wait) $('input').focus(); }, 50);
    return wait;
  }
  window.PinSheet = { ask: ask, close: close };
})();
