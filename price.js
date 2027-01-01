// 查價共用程式（quote／recycle 中英 4 頁＋check.html）：型號清單先拿，價格點一台查一台。後台＝Cloudflare Worker，原始碼和說明在 tools/查價後台/
window.PQ=(()=>{
  const API="https://chiu189-price.chiu189-price.workers.dev";
  const store=(k,v)=>{ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v); }catch(e){} return null; };
  try{ localStorage.removeItem("price_csv_v1"); }catch(e){}   // 舊版把整份價目存在手機裡，清掉
  // 隨機編號，只用來算這支手機今天查了幾台，不含個資
  let id=store("pq_id");
  if(!/^[0-9a-f]{32}$/.test(id||"")){ id=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,"0")).join(""); store("pq_id",id); }
  const timed=(u,o)=>{ const c=new AbortController(), t=setTimeout(()=>c.abort(),12000); return fetch(u,{...o,signal:c.signal}).finally(()=>clearTimeout(t)); };
  // 店裡專用：開過 …#shop=通行碼 的裝置不限台數。通行碼先從網址拿掉（免得複製網址給客人時一起送出去），後台說對才記住
  let shop=store("pq_shop")||"", ready=Promise.resolve();
  const say=t=>{ const show=()=>{ const e=document.createElement("div"); e.className="pq-say"; e.setAttribute("role","status"); e.textContent=t; document.body.append(e); setTimeout(()=>e.remove(),6000); }; document.body?show():addEventListener("DOMContentLoaded",show); };
  function unlock(){
    if(!location.hash.startsWith("#shop=")) return;
    const k=location.hash.slice(6,106);
    history.replaceState(null,"",location.pathname+location.search);
    open(k);
  }
  function open(k){
    return ready=timed(API+"/api/shop",{method:"POST",body:k}).then(r=>{
      if(r.ok){ shop=k; window["ga-disable-G-KX7S54506Z"]=true; store("pq_shop",k); say(store("pq_shop")===k?"店裡專用：這台查價不限台數":"這次不限台數，但這個瀏覽器記不住（可能是無痕模式）"); }
      else say(r.status===403?"這個專用連結已經失效":"沒有開通成功，請再開一次連結");
    }).catch(()=>say("連不上，請再開一次專用連結"));
  }
  // iPhone 桌面圖示的紀錄跟 Safari 分開、又沒有網址列：被擋的畫面多一顆按鈕，貼上專用連結就開通（只有桌面圖示看得到）
  function addOpen(){
    const box=document.querySelector(".pq-stop"); if(!box||shop||box.querySelector(".pq-staff")) return;
    const bt=document.createElement("button"), en=/^en/i.test(document.documentElement.lang); bt.className="pq-again pq-staff"; bt.textContent=en?"Staff":"店裡人員開通";
    const use=t=>{ const k=(String(t).match(/[0-9a-f]{32}/)||[])[0]; if(!k){ say("沒有找到通行碼，請先複製整條專用連結"); return; }
      open(k).then(()=>{ if(!shop) return; const on=document.querySelector("#models button.on"); on?on.click():location.reload(); }); };
    const typed=()=>{ if(box.querySelector("input")) return; const i=document.createElement("input"); i.placeholder="在這裡貼上專用連結"; i.setAttribute("aria-label","專用連結"); i.autocomplete="off"; i.oninput=()=>{ if(/[0-9a-f]{32}/.test(i.value)) use(i.value); }; box.append(i); i.focus(); };
    bt.onclick=()=>{ try{ navigator.clipboard.readText().then(t=>/[0-9a-f]{32}/.test(t)?use(t):typed(),typed); }catch(e){ typed(); } };
    box.append(bt);
  }
  if(navigator.standalone===true) addEventListener("DOMContentLoaded",()=>new MutationObserver(addOpen).observe(document.body,{childList:true,subtree:true}));
  unlock(); addEventListener("hashchange",unlock);   // 頁面已經開著時再點連結也有用
  if(shop) window["ga-disable-G-KX7S54506Z"]=true;   // 店裡自己查的不算進網站統計（quote.html 的 hit 也會看 staff）
  // 清單：上次記住的先畫，後台來的不一樣才換；都沒有就 cb(null)
  function list(kind,cb){
    const key="pq_list_"+kind; let shown=store(key), ok=false;
    if(shown) try{ cb(JSON.parse(shown)); ok=true; }catch(e){ shown=null; }
    timed(API+"/api/list?kind="+kind).then(r=>r.ok?r.text():Promise.reject()).then(t=>{ const d=JSON.parse(t); if(t!==shown){ store(key,t); ok=true; cb(d); } }).catch(()=>{ if(!ok) cb(null); });
  }
  // 查一台：{rows}＝有價格、{stop:1}＝今天查太多台、{fail:1}＝連不上。查到的這一頁會記住，不重複問
  const done=new Map();
  function price(kind,b,m){
    shop=store("pq_shop")||shop;   // 別的分頁剛開通，這頁也跟著算
    const k=kind+"|"+b+"|"+m;
    if(!done.has(k)) done.set(k, ready.then(()=>timed(API+"/api/price",{method:"POST",body:JSON.stringify(shop?{kind,b,m,d:id,s:shop}:{kind,b,m,d:id})}))
      .then(r=>r.status===429?{stop:1}:r.ok?r.json():{fail:1}).catch(()=>({fail:1})).then(r=>{ if(!r.rows) done.delete(k); return r; }));
    return done.get(k);
  }
  const st=document.createElement("style");
  st.textContent=`.pq-wait{display:flex;align-items:center;justify-content:center;gap:10px;padding:34px 0;color:var(--muted);font-size:15px}
.pq-spin{width:20px;height:20px;border-radius:50%;border:3px solid var(--line);border-top-color:var(--accent);animation:pqr .8s linear infinite}
@keyframes pqr{to{transform:rotate(1turn)}}@media (prefers-reduced-motion:reduce){.pq-spin{animation-duration:3s}}
.pq-say{position:fixed;left:50%;top:84px;transform:translateX(-50%);z-index:9999;width:max-content;max-width:86vw;background:#222;color:#fff;font-size:16px;padding:12px 18px;border-radius:12px}
.pq-stop{text-align:center;padding:20px 6px;font-size:15px;line-height:1.7}
.pq-stop button{display:block;margin-top:12px;border:0;border-radius:12px;background:var(--ok);color:#fff;font-weight:700;font-size:16px;padding:13px 18px;width:100%;cursor:pointer}
.pq-stop input{box-sizing:border-box;width:100%;margin-top:8px;padding:12px;font-size:16px;border:1px solid var(--line);border-radius:10px}
.pq-stop .pq-again{background:none;color:var(--muted);font-weight:400;font-size:14px;padding:8px;margin-top:4px;text-decoration:underline}`;
  document.head.append(st);
  return {list,price,staff:()=>!!(shop||store("pq_shop"))};
})();
