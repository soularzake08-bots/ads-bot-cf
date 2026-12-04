export const PAGE = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Earn Ads</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
__AD_SCRIPT_TAG__
<script src="https://w.tads.me/widget.js"></script>
<script src="https://sad.adsgram.ai/js/sad.min.js"></script>
<style>
:root{--bg:#0a0e16;--card:#131a26;--card2:#18212f;--line:#243044;--gold:#f5c451;--gold2:#e0a526;--txt:#f2f5fa;--mut:#8b97ab;--ok:#3ddc97;--bad:#ff6b6b}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;background:var(--bg);color:var(--txt);font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Arabic",sans-serif}
body{min-height:100vh;padding:16px 16px 96px;background:radial-gradient(900px 380px at 50% -120px,#2a2108 0,transparent 70%),var(--bg)}
small{color:var(--mut);display:block;font-size:11.5px;font-weight:400;margin-top:2px}
.top{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
.brand{display:flex;gap:10px;align-items:center;font-weight:700}
.logo{width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,var(--gold),var(--gold2));display:grid;place-items:center;color:#1a1304;font-weight:900;font-size:18px}
.chip{font-size:12px;color:var(--mut);background:var(--card);border:1px solid var(--line);padding:6px 10px;border-radius:99px}
.hero{position:relative;overflow:hidden;border-radius:22px;padding:20px;background:linear-gradient(145deg,#1d2638,#141b29);border:1px solid var(--line);box-shadow:0 10px 30px #0008}
.hero:before{content:"";position:absolute;inset:-40% -20% auto auto;width:220px;height:220px;background:radial-gradient(circle,#f5c45133,transparent 70%)}
.lbl{color:var(--mut);font-size:13px}
.usd{font-size:40px;font-weight:800;letter-spacing:-1px;margin:6px 0 2px;color:var(--gold);direction:ltr;text-align:start}
.pts{color:var(--mut);font-size:13px;direction:ltr;text-align:start}
.row{display:flex;gap:10px;margin-top:12px}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px;flex:1}
.card b{font-size:20px;display:block;direction:ltr;text-align:start}
.bar{height:10px;border-radius:99px;background:#0c121c;border:1px solid var(--line);overflow:hidden;margin-top:10px}
.bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--gold2),var(--gold));border-radius:99px;transition:width .5s}
.btn{width:100%;border:0;border-radius:16px;padding:16px;font-size:17px;font-weight:700;color:#1a1304;background:linear-gradient(135deg,var(--gold),var(--gold2));box-shadow:0 8px 22px #e0a52633;margin-top:14px}
.btn:active{transform:scale(.98)}.btn:disabled{opacity:.45;box-shadow:none}
.btn.sec{background:var(--card2);color:var(--txt);border:1px solid var(--line);box-shadow:none}
.tabs{position:fixed;inset:auto 0 0 0;display:flex;background:#0d1320ee;backdrop-filter:blur(10px);border-top:1px solid var(--line);padding:8px 8px calc(8px + env(safe-area-inset-bottom))}
.tab{flex:1;text-align:center;color:var(--mut);font-size:12px;padding:6px;border-radius:12px;border:0;background:none}
.tab span{display:block;font-size:20px}.tab.on{color:var(--gold);background:#f5c4511a}
.pg{display:none}.pg.on{display:block;animation:f .25s}
@keyframes f{from{opacity:0;transform:translateY(6px)}to{opacity:1}}
h3{margin:18px 4px 8px;font-size:15px}
.item{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:var(--card);border:1px solid var(--line);border-radius:14px;margin-bottom:8px;font-size:14px}
.st{font-size:12px;padding:4px 9px;border-radius:99px;font-weight:600}
.pending{background:#f5c4511f;color:var(--gold)}.paid{background:#3ddc971f;color:var(--ok)}.rejected{background:#ff6b6b1f;color:var(--bad)}
input,select{width:100%;background:#0c121c;border:1px solid var(--line);color:var(--txt);border-radius:14px;padding:14px;font-size:15px;margin-top:8px;direction:ltr;text-align:start}
.copy{display:flex;gap:8px;align-items:center;background:#0c121c;border:1px solid var(--line);border-radius:14px;padding:12px;margin-top:10px;font-size:12.5px;word-break:break-all;direction:ltr}
.toast{position:fixed;left:50%;bottom:92px;transform:translate(-50%,20px);background:#1f2a3d;border:1px solid var(--line);padding:12px 16px;border-radius:14px;opacity:0;transition:.25s;pointer-events:none;max-width:90%;text-align:center;font-size:14px;z-index:9}
.toast.on{opacity:1;transform:translate(-50%,0)}.toast.ok{border-color:var(--ok)}.toast.err{border-color:var(--bad)}
.sk{background:linear-gradient(90deg,#161e2c,#1f2a3d,#161e2c);background-size:200% 100%;animation:s 1.2s infinite;border-radius:10px;color:transparent!important}
@keyframes s{to{background-position:-200% 0}}
.err{text-align:center;padding:40px 10px;color:var(--mut)}
.note{font-size:12.5px;color:var(--mut);line-height:1.7;margin:10px 4px}
</style></head><body>
<div class="top"><div class="brand"><div class="logo">$</div><div>Earn Ads<small>اربح من الإعلانات</small></div></div><div class="chip" id="chip">…</div></div>
<div id="err" class="err" style="display:none"><div style="font-size:38px">⚠️</div><p>تعذر الاتصال بالخادم<small>Could not reach the server</small></p><button class="btn sec" onclick="load()">إعادة المحاولة / Retry</button></div>

<div id="home" class="pg on">
 <div class="hero"><div class="lbl">رصيدك · Balance</div><div class="usd sk" id="usd">0.000 USDT</div><div class="pts sk" id="pts">0 pts</div></div>
 <div class="row"><div class="card"><div class="lbl">إعلانات اليوم<small>Ads today</small></div><b id="ads">–</b><div class="bar"><i id="bar"></i></div></div>
 <div class="card"><div class="lbl">مجموع المشاهدات<small>Total ads</small></div><b id="tot">–</b></div></div>
 <button class="btn" id="w" onclick="watch()">▶️ شاهد إعلان واربح<small style="color:#4a3a10">Watch an ad and earn</small></button>
 <button class="btn sec" id="tw" onclick="watchTads()">🎁 إعلان إضافي صغير<small>Extra small ad bonus</small></button>
 <button class="btn sec" id="ag" onclick="watchAg()">🎬 إعلان فيديو صغير<small>Small video ad bonus</small></button>
 <p class="note" id="rate"></p>
 <button class="btn sec" onclick="share()">📤 ادع صديق<small>Invite a friend</small></button>
 <button class="btn sec" onclick="support()">💬 دعم<small>Support · WhatsApp</small></button>
</div>

<div id="inv" class="pg">
 <div class="hero"><div class="lbl">ادع أصدقاءك<small>Invite friends</small></div><div class="usd" id="refs" style="font-size:34px">0</div><div class="pts" id="refpct"></div></div>
 <div class="copy" id="link">…</div>
 <button class="btn" onclick="share()">📤 شارك الرابط / Share</button>
 <button class="btn sec" onclick="copyLink()">📋 نسخ / Copy</button>
</div>

<div id="wd" class="pg">
 <div class="hero"><div class="lbl">متاح للسحب<small>Available</small></div><div class="usd" id="usd2">0.000 USDT</div><div class="pts" id="minw"></div></div>
 <h3>سحب USDT (Binance) <small style="display:inline">· Withdraw</small></h3>
 <select id="meth" onchange="meth()"><option value="BINANCE_ID">Binance ID (USDT)</option><option value="CASHPLUS">Cash Plus</option><option value="CIH">CIH Bank</option><option value="BARID">Barid Bank (Al Barid)</option></select>
 <input id="nm" placeholder="الاسم الكامل / Full name" autocomplete="off" style="display:none">
 <input id="addr" inputmode="numeric" placeholder="Binance ID (UID) / رقم Binance ID" autocomplete="off">
 <button class="btn" id="wb" onclick="withdraw()">طلب سحب<small style="color:#4a3a10">Request withdrawal</small></button>
 <p class="note" id="wnote"></p>
 <button class="btn sec" onclick="support()">💬 دعم<small>Support · WhatsApp</small></button>
 <h3>السجل · History</h3><div id="hist"></div>
</div>

<div class="tabs"><button class="tab on" data-p="home"><span>🏠</span>الرئيسية · Home</button><button class="tab" data-p="inv"><span>👥</span>دعوة · Invite</button><button class="tab" data-p="wd"><span>💸</span>سحب · Withdraw</button></div>
<div class="toast" id="toast"></div>
<script>
const tg=Telegram.WebApp;tg.ready();tg.expand();try{tg.setHeaderColor('#0a0e16');tg.setBackgroundColor('#0a0e16')}catch(e){}
const H={'Content-Type':'application/json','X-Init':tg.initData};
const $=i=>document.getElementById(i);let S=null;
function toast(t,k){const e=$('toast');e.textContent=t;e.className='toast on '+(k||'');clearTimeout(e._t);e._t=setTimeout(()=>e.className='toast',2800);try{tg.HapticFeedback.notificationOccurred(k==='err'?'error':'success')}catch(x){}}
async function api(p,body){const r=await fetch('/api/'+p,{method:body?'POST':'GET',headers:H,body:body?JSON.stringify(body):undefined});const d=await r.json().catch(()=>({error:'server'}));if(!r.ok&&!d.error)d.error='server';return d}
function render(d){S=d;
 for(const i of ['usd','pts'])$(i).classList.remove('sk');
 $('usd').textContent=d.usd.toFixed(3)+' USDT';$('usd2').textContent=d.usd.toFixed(3)+' USDT';
 $('pts').textContent=d.points.toLocaleString('en',{maximumFractionDigits:2})+' pts';
 $('ads').textContent=d.ads_today+' / '+d.cap;$('tot').textContent=d.total_ads;
 $('bar').style.width=Math.min(100,d.ads_today/d.cap*100)+'%';
 $('rate').innerHTML='<div>النقاط حسب قيمة كل إعلان · '+d.ppu.toLocaleString('en')+' نقطة = 1 USDT</div><div dir="ltr" style="text-align:start">Points depend on the ad value · '+d.ppu.toLocaleString('en')+' pts = 1 USDT</div>';
 $('chip').textContent='ID '+d.uid;
 $('refs').textContent=d.refs;$('refpct').textContent='+'+d.ref_percent+'% من أرباحهم · of their earnings';
 $('link').textContent=d.ref_link;meth();
 $('hist').innerHTML=d.history.length?d.history.map(h=>'<div class="item"><div>'+h.usd+' USDT<small>'+({BINANCE_ID:'Binance',CASHPLUS:'Cash Plus',CIH:'CIH',BARID:'Barid Bank'}[h.network]||h.network)+' · '+h.ts.slice(0,10)+'</small></div><span class="st '+h.status+'">'+({pending:'قيد المراجعة',paid:'تم الدفع ✅',rejected:'مرفوض'}[h.status]||h.status)+'</span></div>').join(''):'<p class="note">لا يوجد سحب بعد · No withdrawals yet</p>';
}
async function load(){$('err').style.display='none';
 try{const d=await api('me');if(d.error)throw 0;render(d)}catch(e){$('err').style.display='block'}}
async function watch(){const b=$('w');b.disabled=true;
 try{
  const t=await api('start',{});if(t.error){toast(t.error,'err');b.disabled=false;return}
  try{await (__AD_SHOW_JS__)}catch(e){toast('لا يوجد إعلان الآن، عاود من بعد · No ad available now','err');b.disabled=false;return}
  let d;for(let i=0;i<8;i++){d=await api('reward',{t:t.token});if(!d.pending)break;await new Promise(z=>setTimeout(z,1500))}
  if(d.error||d.pending){toast('قيد التأكيد، سيظهر الرصيد قريبا · Pending confirmation','err');await load()}else{toast('+'+(+d.added).toFixed(2)+' نقطة · points','ok');await load()}
 }catch(e){toast('خطأ · Error','err')}
 const h=b.innerHTML;let n=10;b.disabled=true;const iv=setInterval(()=>{n--;if(n<=0){clearInterval(iv);b.innerHTML=h;b.disabled=false}else b.textContent='⏳ '+n+'s'},1000);b.textContent='⏳ '+n+'s'}
const MN={BINANCE_ID:['Binance ID (UID) / رقم Binance ID','أدخل Binance ID (رقم UID فقط، تلقاه فـ Binance > الملف الشخصي). الدفع تحويل داخلي بدون رسوم، يدويا بعد المراجعة.','Enter your Binance ID (UID number only, in Binance > Profile). Paid by internal transfer, manually after review.'],CASHPLUS:['رقم الهاتف / Phone (06xxxxxxxx)','Cash Plus: اكتب اسمك الكامل ورقم هاتفك. غادي نصيفطو ليك الفلوس يدويا.','Cash Plus: enter your full name and phone number. Paid manually.'],CIH:['RIB (24 رقم / digits)','CIH Bank: اكتب اسمك الكامل و RIB (24 رقم). التحويل يدويا بعد المراجعة.','CIH Bank: enter your full name and RIB (24 digits). Paid manually after review.'],BARID:['RIB (24 رقم / digits)','Barid Bank: اكتب اسمك الكامل و RIB (24 رقم). التحويل يدويا بعد المراجعة.','Barid Bank: enter your full name and RIB (24 digits). Paid manually after review.']};
function meth(){const m=$('meth').value,x=MN[m];$('nm').style.display=m==='BINANCE_ID'?'none':'block';$('addr').placeholder=x[0];
 const mn=m==='BINANCE_ID'?(S?S.minw:0.02)+' USDT':'~'+(S?S.min_mad:1)+' USD (10 MAD)';
 $('wnote').innerHTML=x[1]+' الحد الأدنى: '+mn+'<br>'+x[2]+' Min: '+mn;$('minw').textContent='الحد الأدنى · Min '+mn}
async function withdraw(){const m=$('meth').value,id=$('addr').value.trim(),nm=$('nm').value.trim();
 if(m==='BINANCE_ID'&&!/^\\d{5,12}$/.test(id)){toast('رقم Binance ID غير صحيح · Invalid Binance ID','err');return}
 if(m!=='BINANCE_ID'&&nm.split(/\\s+/).length<2){toast('اكتب الاسم الكامل · Enter your full name','err');return}
 const msg=(m==='BINANCE_ID'?'Binance ID: '+id:$('meth').selectedOptions[0].text+'\\n'+nm+'\\n'+id)+'\\n\\nهل المعلومات صحيحة؟ / Are these details correct?';
 const go=async()=>{const b=$('wb');b.disabled=true;
  const d=await api('withdraw',{method:m,name:nm,detail:id});
  if(d.error)toast(d.error,'err');else{toast('تم تسجيل الطلب · Request sent','ok');$('addr').value='';$('nm').value=''}
  await load();b.disabled=false};
 try{tg.showConfirm(msg,ok=>{if(ok)go()})}catch(e){if(confirm(msg))go()}}
let AG=null;
const AGOFF=/not active|inactive|not found|moderat|disabled|blocked|block id|blockid|wrong block|invalid/i;
function agHide(){const b=$('ag');if(b)b.style.display='none';try{localStorage.setItem('agoff',String(Date.now()))}catch(e){}}
try{const t=+localStorage.getItem('agoff');if(t&&Date.now()-t<3600000)document.addEventListener('DOMContentLoaded',agHide)}catch(e){}
function agMsg(r){try{if(r&&typeof r==='object')return (r.description||r.message||'')+(r.state?' ['+r.state+']':'');return String(r||'')}catch(e){return ''}}
async function watchAg(){const b=$('ag');b.disabled=true;
 try{
  if(!window.Adsgram){toast('AdsGram SDK لم يتحمل · SDK not loaded','err');b.disabled=false;return}
  if(!AG)AG=window.Adsgram.init({blockId:"63558",debug:false});
  const t=await api('ag_start',{});if(t.error){toast(t.error,'err');b.disabled=false;return}
  let r;try{r=await AG.show()}catch(e){const m=agMsg(e);if(AGOFF.test(m)){agHide();toast('قريبا · Coming soon','err');return}toast('لا يوجد إعلان الآن · No ad available now','err');b.disabled=false;setTimeout(()=>{b.disabled=false},3000);return}
  if(r&&r.done){const d=await api('ag_reward',{t:t.token});if(d.error){toast('لم تتم المكافأة · Not rewarded ('+d.error+')','err')}else{toast('+'+(+d.added).toFixed(2)+' نقطة · points','ok');await load()}}
  else{const m=agMsg(r);if(AGOFF.test(m)){agHide();toast('قريبا · Coming soon','err')}else toast('لم تكتمل المشاهدة · Not completed','err')}}
 catch(e){toast('لا يوجد إعلان الآن · No ad available now','err')}
 setTimeout(()=>b.disabled=false,5000)}
let TADS=null,TT=null,TDONE=null;
function initTads(){try{TADS=window.tads.init({widgetId:13678,type:'fullscreen',debug:false,
 onShowReward:async()=>{const t=TT;if(!t){toast('TADS: no pending token','err');return}TT=null;let d;try{d=await api('tads_reward',{t})}catch(e){d={error:'net'}}
  if(d.error){toast('لم تتم المكافأة · Not rewarded ('+d.error+')','err')}else{toast('+'+(+d.added).toFixed(2)+' نقطة · points','ok');await load()}},
 onAdsNotFound:()=>{toast('لا يوجد إعلان الآن · No ad available now','err');TT=null}})}catch(e){TADS=null}}
async function watchTads(){const b=$('tw');b.disabled=true;
 try{if(!TADS)initTads();if(!TADS){toast('لا يوجد إعلان الآن · No ad available now','err');b.disabled=false;return}
  const t=await api('tads_start',{});if(t.error){toast(t.error,'err');b.disabled=false;return}
  TT=t.token;
  // keep the token until the reward callback fires: it can arrive after showAd settles, when the user closes the ad
  try{await TADS.showAd()}catch(e){const m=(e&&e.message)||String(e);if(/no ad|too many|not found/i.test(m)){TT=null;toast('TADS: '+m+' · لا يوجد إعلان','err')}}
 }catch(e){TT=null;toast('لا يوجد إعلان الآن · No ad available now','err')}
 setTimeout(()=>b.disabled=false,5000)}
function support(){const u='__SUPPORT_URL__?text='+encodeURIComponent('مرحبا، عندي مشكل في بوت Earn Ads (ID '+(S?S.uid:'')+')');try{tg.openLink(u)}catch(e){window.open(u,'_blank')}}
function copyLink(){navigator.clipboard.writeText(S.ref_link).then(()=>toast('تم النسخ · Copied','ok')).catch(()=>toast(S.ref_link))}
function share(){tg.openTelegramLink('https://t.me/share/url?url='+encodeURIComponent(S.ref_link)+'&text='+encodeURIComponent('شاهد إعلانات واجمع نقاط، وبدلها بـ USDT · Watch ads, collect points, swap them for USDT'))}
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tab,.pg').forEach(x=>x.classList.remove('on'));t.classList.add('on');$(t.dataset.p).classList.add('on');try{tg.HapticFeedback.selectionChanged()}catch(e){}});
load();
setTimeout(()=>{try{Promise.resolve(__AD_INAPP_JS__).catch(()=>{})}catch(e){}},5000);
</script></body></html>`;
