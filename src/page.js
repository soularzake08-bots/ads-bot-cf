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
.tab em{font-style:normal}.tab span{display:block;font-size:20px}.tab.on{color:var(--gold);background:#f5c4511a}
.pg{display:none}.pg.on{display:block;animation:f .25s}
@keyframes f{from{opacity:0;transform:translateY(6px)}to{opacity:1}}
h3{margin:18px 4px 8px;font-size:15px}
.item{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:var(--card);border:1px solid var(--line);border-radius:14px;margin-bottom:8px;font-size:14px}
.st{font-size:12px;padding:4px 9px;border-radius:99px;font-weight:600}
.pending{background:#f5c4511f;color:var(--gold)}.paid{background:#3ddc971f;color:var(--ok)}.rejected{background:#ff6b6b1f;color:var(--bad)}
input,select{width:100%;background:#0c121c;border:1px solid var(--line);color:var(--txt);border-radius:14px;padding:14px;font-size:15px;margin-top:8px;direction:ltr;text-align:start}
.copy{display:flex;gap:8px;align-items:center;background:#0c121c;border:1px solid var(--line);border-radius:14px;padding:12px;margin-top:10px;font-size:12.5px;word-break:break-all;direction:ltr}
.toast{position:fixed;left:50%;bottom:84px;transform:translate(-50%,20px);background:#1f2a3d;border:1px solid var(--line);padding:8px 14px;border-radius:12px;opacity:0;transition:.25s;pointer-events:none;max-width:80%;text-align:center;font-size:13px;z-index:9}
.toast.on{opacity:1;transform:translate(-50%,0)}.toast.ok{border-color:var(--ok)}.toast.err{border-color:var(--bad)}
.sk{background:linear-gradient(90deg,#161e2c,#1f2a3d,#161e2c);background-size:200% 100%;animation:s 1.2s infinite;border-radius:10px;color:transparent!important}
@keyframes s{to{background-position:-200% 0}}
.err{text-align:center;padding:40px 10px;color:var(--mut)}
.note{font-size:12.5px;color:var(--mut);line-height:1.7;margin:10px 4px}
.lgb{display:block;width:100%;text-align:start;margin-top:10px}.lgb.on{border-color:var(--gold);color:var(--gold)}
</style></head><body>
<div class="top"><div class="brand"><div class="logo">$</div><div>Earn Ads<small data-i="brand_sub"></small></div></div><div class="chip" id="chip">…</div></div>
<div id="err" class="err" style="display:none"><div style="font-size:38px">⚠️</div><p data-i="srv"></p><button class="btn sec" onclick="load()" data-i="retry"></button></div>

<div id="home" class="pg on">
 <div class="hero"><div class="lbl" data-i="bal"></div><div class="usd sk" id="usd">0.000 USDT</div><div class="pts sk" id="pts">0 pts</div></div>
 <div class="row"><div class="card"><div class="lbl" data-i="ads_today"></div><b id="ads">–</b><div class="bar"><i id="bar"></i></div></div>
 <div class="card"><div class="lbl" data-i="total_ads"></div><b id="tot">–</b></div></div>
 <button class="btn" id="w" onclick="watch()" data-i="watch"></button>
 <div class="card" id="muse" style="margin-top:10px;display:block"><b style="font-size:16px;direction:inherit"><span style="color:#c9a6ff">✦ Muse AI</span> · <span data-i="muse_t"></span></b><div class="note" id="musep"></div><div class="bar"><i id="musebar"></i></div><div class="note" data-i="muse_note"></div><input id="musewa" inputmode="tel" autocomplete="off" style="display:none" data-ph="muse_wa"><button class="btn" id="museb" onclick="museClaim()" style="display:none" data-i="muse_btn"></button></div>
 <div class="card" id="gem" style="margin-top:10px;display:block"><b style="font-size:16px;direction:inherit"><span style="color:#8ab4f8">✦ Gemini</span> · <span data-i="gem_t"></span></b><div class="note" id="gemp"></div><div class="bar"><i id="gembar"></i></div><div class="note" data-i="gem_note"></div><button class="btn" id="gemb" onclick="gemClaim()" data-i="gem_btn" style="display:none"></button></div>
 <button class="btn sec" id="ag" onclick="watchAg()" data-i="ag"></button>
 <button class="btn sec" id="tw" onclick="watchTads()" data-i="tads"></button>
 <p class="note" id="rate"></p>
 <button class="btn sec" onclick="openSheet()" data-i="invite"></button>
 <button class="btn sec" onclick="support()" data-i="support"></button>
</div>

<div id="inv" class="pg">
 <div class="hero"><div class="lbl" data-i="inv_title"></div><div class="usd" id="refs" style="font-size:34px">0</div><div class="pts" id="refpct"></div></div>
 <div class="copy" id="link">…</div>
 <button class="btn" onclick="share()" data-i="share"></button>
 <button class="btn sec" onclick="copyLink()" data-i="copy"></button>
</div>

<div id="wd" class="pg">
 <div class="hero"><div class="lbl" data-i="avail"></div><div class="usd" id="usd2">0.000 USDT</div><div class="pts" id="minw"></div></div>
 <h3 data-i="wd_title"></h3>
 <select id="meth" onchange="meth()"><option value="BINANCE_ID">Binance ID (USDT)</option><option value="CASHPLUS">Cash Plus</option><option value="CIH">CIH Bank</option><option value="BARID">Barid Bank (Al Barid)</option></select>
 <input id="nm" data-ph="nm_ph" autocomplete="off" style="display:none">
 <input id="addr" inputmode="numeric" placeholder="Binance ID (UID)" autocomplete="off">
 <button class="btn" id="wb" onclick="withdraw()" data-i="wd_btn"></button>
 <p class="note" id="wnote"></p>
 <button class="btn sec" onclick="support()" data-i="support"></button>
 <h3 data-i="hist"></h3><div id="hist"></div>
</div>

<div id="set" class="pg">
 <div class="hero"><div class="lbl" data-i="lang_title"></div></div>
 <button class="btn sec lgb" data-l="ar" onclick="setLang('ar')">العربية</button>
 <button class="btn sec lgb" data-l="fr" onclick="setLang('fr')">Français</button>
 <button class="btn sec lgb" data-l="es" onclick="setLang('es')">Español</button>
 <button class="btn sec lgb" data-l="en" onclick="setLang('en')">English</button>
</div>

<div class="tabs"><button class="tab on" data-p="home"><span>🏠</span><em data-i="tab_home"></em></button><button class="tab" data-p="inv"><span>👥</span><em data-i="tab_inv"></em></button><button class="tab" data-p="wd"><span>💸</span><em data-i="tab_wd"></em></button><button class="tab" data-p="set"><span>⚙️</span><em data-i="tab_set"></em></button></div>
<div id="sheetbg" onclick="closeSheet()" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:8"></div>
<div id="sheet" style="display:none;position:fixed;left:0;right:0;bottom:0;background:#141c2b;border-top:1px solid var(--line);border-radius:18px 18px 0 0;padding:16px 16px 24px;z-index:8">
 <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><b data-i="invite"></b><span onclick="closeSheet()" style="cursor:pointer;font-size:20px;padding:0 6px">✕</span></div>
 <button class="btn" onclick="share();closeSheet()" data-i="share"></button>
 <button class="btn sec" style="margin-top:8px" onclick="copyLink();closeSheet()" data-i="copy"></button>
</div>
<div class="toast" id="toast"></div>
<script>
const tg=Telegram.WebApp;tg.ready();tg.expand();try{tg.setHeaderColor('#0a0e16');tg.setBackgroundColor('#0a0e16')}catch(e){}
const H={'Content-Type':'application/json','X-Init':tg.initData};
const $=i=>document.getElementById(i);let S=null;
const I={
ar:{t_nowd:'لا يوجد سحب بعد',brand_sub:'اربح من الإعلانات',bal:'رصيدك',ads_today:'إعلانات اليوم',total_ads:'مجموع المشاهدات',watch:'▶️ شاهد إعلان واربح',tads:'🎁 إعلان إضافي صغير',ag:'🎬 إعلان فيديو صغير',invite:'📤 ادع صديق',support:'💬 دعم (واتساب)',inv_title:'ادع أصدقاءك',share:'📤 شارك الرابط',copy:'📋 نسخ',avail:'متاح للسحب',wd_title:'سحب الأرباح',nm_ph:'الاسم الكامل',wd_btn:'طلب سحب',hist:'السجل',tab_home:'الرئيسية',tab_inv:'دعوة',tab_wd:'سحب',tab_set:'الإعدادات',lang_title:'اللغة',retry:'إعادة المحاولة',srv:'تعذر الاتصال بالخادم',
rate:'النقاط حسب قيمة كل إعلان · {0} نقطة = 1 USDT',refpct:'+{0}% من أرباحهم',minw:'الحد الأدنى: {0}',pts:'نقطة',
st_pending:'قيد المراجعة',st_paid:'تم الدفع ✅',st_rejected:'مرفوض',
n_BINANCE_ID:'أدخل Binance ID (رقم UID فقط، تلقاه فـ Binance > الملف الشخصي). الدفع تحويل داخلي بدون رسوم، يدويا بعد المراجعة.',n_CASHPLUS:'Cash Plus: اكتب اسمك الكامل ورقم هاتفك. غادي نصيفطو ليك الفلوس يدويا.',n_CIH:'CIH Bank: اكتب اسمك الكامل و RIB (24 رقم). التحويل يدويا بعد المراجعة.',n_BARID:'Barid Bank: اكتب اسمك الكامل و RIB (24 رقم). التحويل يدويا بعد المراجعة.',
p_BINANCE_ID:'Binance ID (UID)',p_CASHPLUS:'رقم الهاتف (06xxxxxxxx)',p_CIH:'RIB (24 رقم)',p_BARID:'RIB (24 رقم)',
t_nf:'لا يوجد إعلان الآن، عاود من بعد',t_soon:'قريبا',t_pend:'قيد التأكيد، سيظهر الرصيد قريبا',t_err:'خطأ',t_badid:'رقم Binance ID غير صحيح',t_name:'اكتب الاسم الكامل',t_ok:'هل المعلومات صحيحة؟',t_sent:'تم تسجيل الطلب',t_notrew:'لم تتم المكافأة',t_notdone:'لم تكتمل المشاهدة',t_copied:'تم النسخ',t_sdk:'تعذر تحميل الإعلان',
e_bid:'رقم Binance ID غير صحيح (أرقام فقط)',e_name:'اكتب الاسم الكامل',e_phone:'رقم الهاتف غير صحيح',e_rib:'RIB لازم يكون 24 رقم',e_method:'طريقة غير صحيحة',e_pending:'عندك طلب قيد المعالجة',e_again:'حاول مرة أخرى',e_daily:'وصلت الحد اليومي',e_wait:'تمهل قليلا',
muse_t:'🎁 جائزة: Muse AI 1 مليار',muse_note:'ادع 20 صديق (كل واحد يبدا البوت من الرابط ديالك) وشاهد 150 إعلان. العرض محدود ومرتبط بالتوفر، والأدمن يصيفط ليك الحساب ف واتساب يدويا.',muse_prog:'الدعوات {0}/20 · الإعلانات {1}/150',muse_btn:'📩 سجل طلبك (رقم واتساب)',muse_wa:'رقم واتساب (06xxxxxxxx)',muse_done:'تم تسجيل طلبك ✅ الحساب غادي يوصلك ف واتساب',muse_wabad:'رقم واتساب غير صحيح',
gem_t:'🎁 جائزة: Gemini Pro لمدة 3 أشهر',gem_note:'ادع 10 أصدقاء حقيقيين (كل واحد يشاهد 3 إعلانات على الأقل) وشاهد 150 إعلان. العرض محدود ومرتبط بالتوفر، ويسلمها الأدمن يدويا.',gem_btn:'طلب الجائزة',gem_done:'تم إرسال طلبك ✅ سيتم التواصل معك',gem_prog:'الدعوات {0}/10 · الإعلانات {1}/150',
sup_msg:'مرحبا، عندي مشكل في بوت Earn Ads (ID {0})',share_msg:'شاهد إعلانات واجمع نقاط، وبدلها بـ USDT'},
fr:{t_nowd:'Aucun retrait pour le moment',brand_sub:'Gagnez avec les pubs',bal:'Votre solde',ads_today:'Pubs aujourd’hui',total_ads:'Total des pubs',watch:'▶️ Regarder une pub et gagner',tads:'🎁 Petite pub bonus',ag:'🎬 Petite pub vidéo bonus',invite:'📤 Inviter un ami',support:'💬 Aide (WhatsApp)',inv_title:'Invitez vos amis',share:'📤 Partager le lien',copy:'📋 Copier',avail:'Disponible au retrait',wd_title:'Retirer vos gains',nm_ph:'Nom complet',wd_btn:'Demander un retrait',hist:'Historique',tab_home:'Accueil',tab_inv:'Inviter',tab_wd:'Retrait',tab_set:'Réglages',lang_title:'Langue',retry:'Réessayer',srv:'Impossible de joindre le serveur',
rate:'Les points dépendent de la valeur de chaque pub · {0} pts = 1 USDT',refpct:'+{0}% de leurs gains',minw:'Minimum : {0}',pts:'pts',
st_pending:'En attente',st_paid:'Payé ✅',st_rejected:'Refusé',
n_BINANCE_ID:'Entrez votre Binance ID (numéro UID uniquement, dans Binance > Profil). Paiement par transfert interne, manuel après vérification.',n_CASHPLUS:'Cash Plus : entrez votre nom complet et votre numéro de téléphone. Paiement manuel.',n_CIH:'CIH Bank : entrez votre nom complet et votre RIB (24 chiffres). Paiement manuel après vérification.',n_BARID:'Barid Bank : entrez votre nom complet et votre RIB (24 chiffres). Paiement manuel après vérification.',
p_BINANCE_ID:'Binance ID (UID)',p_CASHPLUS:'Téléphone (06xxxxxxxx)',p_CIH:'RIB (24 chiffres)',p_BARID:'RIB (24 chiffres)',
t_nf:'Aucune pub disponible pour le moment',t_soon:'Bientôt',t_pend:'En cours de confirmation, le solde apparaîtra bientôt',t_err:'Erreur',t_badid:'Binance ID invalide',t_name:'Entrez votre nom complet',t_ok:'Ces informations sont-elles correctes ?',t_sent:'Demande envoyée',t_notrew:'Pas de récompense',t_notdone:'Visionnage non terminé',t_copied:'Copié',t_sdk:'Impossible de charger la pub',
e_bid:'Binance ID invalide (chiffres uniquement)',e_name:'Entrez votre nom complet',e_phone:'Numéro de téléphone invalide',e_rib:'Le RIB doit avoir 24 chiffres',e_method:'Méthode invalide',e_pending:'Vous avez déjà une demande en cours',e_again:'Réessayez',e_daily:'Limite quotidienne atteinte',e_wait:'Patientez un instant',
muse_t:'🎁 Récompense : Muse AI 1 milliard',muse_note:'Invitez 20 amis (chacun doit démarrer le bot avec votre lien) et regardez 150 pubs. Offre limitée, selon disponibilité, l’admin envoie le compte manuellement sur WhatsApp.',muse_prog:'Invitations {0}/20 · Pubs {1}/150',muse_btn:'📩 Enregistrer ma demande (numéro WhatsApp)',muse_wa:'Numéro WhatsApp (06xxxxxxxx)',muse_done:'Demande enregistrée ✅ le compte arrive sur WhatsApp',muse_wabad:'Numéro WhatsApp invalide',
gem_t:'🎁 Récompense : Gemini Pro 3 mois',gem_note:'Invitez 10 vrais amis (chacun doit regarder au moins 3 pubs) et regardez 150 pubs. Offre limitée, selon disponibilité, remise manuellement par l’admin.',gem_btn:'Demander la récompense',gem_done:'Demande envoyée ✅ vous serez contacté',gem_prog:'Invitations {0}/10 · Pubs {1}/150',
sup_msg:'Bonjour, j’ai un problème avec le bot Earn Ads (ID {0})',share_msg:'Regardez des pubs, gagnez des points et échangez-les contre des USDT'},
es:{t_nowd:'Aún no hay retiros',brand_sub:'Gana con anuncios',bal:'Tu saldo',ads_today:'Anuncios de hoy',total_ads:'Total de anuncios',watch:'▶️ Ver un anuncio y ganar',tads:'🎁 Pequeño anuncio extra',ag:'🎬 Pequeño anuncio de video extra',invite:'📤 Invitar a un amigo',support:'💬 Soporte (WhatsApp)',inv_title:'Invita a tus amigos',share:'📤 Compartir enlace',copy:'📋 Copiar',avail:'Disponible para retirar',wd_title:'Retirar ganancias',nm_ph:'Nombre completo',wd_btn:'Solicitar retiro',hist:'Historial',tab_home:'Inicio',tab_inv:'Invitar',tab_wd:'Retiro',tab_set:'Ajustes',lang_title:'Idioma',retry:'Reintentar',srv:'No se pudo conectar con el servidor',
rate:'Los puntos dependen del valor de cada anuncio · {0} pts = 1 USDT',refpct:'+{0}% de sus ganancias',minw:'Mínimo: {0}',pts:'pts',
st_pending:'En revisión',st_paid:'Pagado ✅',st_rejected:'Rechazado',
n_BINANCE_ID:'Introduce tu Binance ID (solo el número UID, en Binance > Perfil). Pago por transferencia interna, manual tras la revisión.',n_CASHPLUS:'Cash Plus: introduce tu nombre completo y tu número de teléfono. Pago manual.',n_CIH:'CIH Bank: introduce tu nombre completo y tu RIB (24 dígitos). Pago manual tras la revisión.',n_BARID:'Barid Bank: introduce tu nombre completo y tu RIB (24 dígitos). Pago manual tras la revisión.',
p_BINANCE_ID:'Binance ID (UID)',p_CASHPLUS:'Teléfono (06xxxxxxxx)',p_CIH:'RIB (24 dígitos)',p_BARID:'RIB (24 dígitos)',
t_nf:'No hay anuncios disponibles ahora',t_soon:'Próximamente',t_pend:'Pendiente de confirmación, el saldo aparecerá pronto',t_err:'Error',t_badid:'Binance ID no válido',t_name:'Introduce tu nombre completo',t_ok:'¿Son correctos estos datos?',t_sent:'Solicitud enviada',t_notrew:'Sin recompensa',t_notdone:'No terminaste de verlo',t_copied:'Copiado',t_sdk:'No se pudo cargar el anuncio',
e_bid:'Binance ID no válido (solo números)',e_name:'Introduce tu nombre completo',e_phone:'Número de teléfono no válido',e_rib:'El RIB debe tener 24 dígitos',e_method:'Método no válido',e_pending:'Ya tienes una solicitud pendiente',e_again:'Inténtalo de nuevo',e_daily:'Límite diario alcanzado',e_wait:'Espera un momento',
muse_t:'🎁 Premio: Muse AI 1 mil millones',muse_note:'Invita a 20 amigos (cada uno debe iniciar el bot con tu enlace) y mira 150 anuncios. Oferta limitada, según disponibilidad, el admin envía la cuenta manualmente por WhatsApp.',muse_prog:'Invitaciones {0}/20 · Anuncios {1}/150',muse_btn:'📩 Registrar mi solicitud (número WhatsApp)',muse_wa:'Número WhatsApp (06xxxxxxxx)',muse_done:'Solicitud registrada ✅ la cuenta llega por WhatsApp',muse_wabad:'Número WhatsApp no válido',
gem_t:'🎁 Premio: Gemini Pro 3 meses',gem_note:'Invita a 10 amigos reales (cada uno debe ver al menos 3 anuncios) y mira 150 anuncios. Oferta limitada, según disponibilidad, entregada manualmente por el admin.',gem_btn:'Solicitar premio',gem_done:'Solicitud enviada ✅ te contactaremos',gem_prog:'Invitaciones {0}/10 · Anuncios {1}/150',
sup_msg:'Hola, tengo un problema con el bot Earn Ads (ID {0})',share_msg:'Mira anuncios, junta puntos y cámbialos por USDT'},
en:{t_nowd:'No withdrawals yet',brand_sub:'Earn from ads',bal:'Your balance',ads_today:'Ads today',total_ads:'Total ads',watch:'▶️ Watch an ad and earn',tads:'🎁 Extra small ad bonus',ag:'🎬 Small video ad bonus',invite:'📤 Invite a friend',support:'💬 Support (WhatsApp)',inv_title:'Invite your friends',share:'📤 Share link',copy:'📋 Copy',avail:'Available to withdraw',wd_title:'Withdraw earnings',nm_ph:'Full name',wd_btn:'Request withdrawal',hist:'History',tab_home:'Home',tab_inv:'Invite',tab_wd:'Withdraw',tab_set:'Settings',lang_title:'Language',retry:'Retry',srv:'Could not reach the server',
rate:'Points depend on the ad value · {0} pts = 1 USDT',refpct:'+{0}% of their earnings',minw:'Minimum: {0}',pts:'pts',
st_pending:'Pending review',st_paid:'Paid ✅',st_rejected:'Rejected',
n_BINANCE_ID:'Enter your Binance ID (UID number only, in Binance > Profile). Paid by internal transfer, manually after review.',n_CASHPLUS:'Cash Plus: enter your full name and phone number. Paid manually.',n_CIH:'CIH Bank: enter your full name and RIB (24 digits). Paid manually after review.',n_BARID:'Barid Bank: enter your full name and RIB (24 digits). Paid manually after review.',
p_BINANCE_ID:'Binance ID (UID)',p_CASHPLUS:'Phone (06xxxxxxxx)',p_CIH:'RIB (24 digits)',p_BARID:'RIB (24 digits)',
t_nf:'No ad available right now',t_soon:'Coming soon',t_pend:'Pending confirmation, the balance will show soon',t_err:'Error',t_badid:'Invalid Binance ID',t_name:'Enter your full name',t_ok:'Are these details correct?',t_sent:'Request sent',t_notrew:'Not rewarded',t_notdone:'Not completed',t_copied:'Copied',t_sdk:'Could not load the ad',
e_bid:'Invalid Binance ID (digits only)',e_name:'Enter your full name',e_phone:'Invalid phone number',e_rib:'RIB must be 24 digits',e_method:'Invalid method',e_pending:'You already have a pending request',e_again:'Try again',e_daily:'Daily limit reached',e_wait:'Wait a bit',
muse_t:'🎁 Reward: Muse AI 1 billion',muse_note:'Invite 20 friends (each must start the bot from your link) and watch 150 ads. Limited offer, subject to availability, the admin sends the account manually on WhatsApp.',muse_prog:'Invites {0}/20 · Ads {1}/150',muse_btn:'📩 Register my claim (WhatsApp number)',muse_wa:'WhatsApp number (06xxxxxxxx)',muse_done:'Claim registered ✅ the account arrives on WhatsApp',muse_wabad:'Invalid WhatsApp number',
gem_t:'🎁 Reward: Gemini Pro for 3 months',gem_note:'Invite 10 real friends (each must watch at least 3 ads) and watch 150 ads. Limited offer, subject to availability, delivered manually by the admin.',gem_btn:'Claim reward',gem_done:'Request sent ✅ we will contact you',gem_prog:'Invites {0}/10 · Ads {1}/150',
sup_msg:'Hello, I have a problem with the Earn Ads bot (ID {0})',share_msg:'Watch ads, collect points, swap them for USDT'}};
const LN={ar:'العربية',fr:'Français',es:'Español',en:'English'};
let LANG='ar';
function t(k,a){let s=(I[LANG]&&I[LANG][k])||I.en[k]||k;if(a!==undefined)s=s.replace('{0}',a);return s}
function eMsg(e){const s=String(e||'');const m=[[/Binance ID/i,'e_bid'],[/full name/i,'e_name'],[/phone/i,'e_phone'],[/RIB/,'e_rib'],[/Invalid method/i,'e_method'],[/Pending request/i,'e_pending'],[/Try again/i,'e_again'],[/Daily limit/i,'e_daily'],[/Wait a bit/i,'e_wait'],[/WhatsApp/i,'muse_wabad']];for(const x of m)if(x[0].test(s))return t(x[1]);return s}
function applyLang(l){if(!I[l])l='ar';LANG=l;try{localStorage.setItem('lang',l)}catch(e){}
 document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-i]').forEach(e=>{e.textContent=t(e.dataset.i)});
 document.querySelectorAll('[data-ph]').forEach(e=>{e.placeholder=t(e.dataset.ph)});
 document.querySelectorAll('.lgb').forEach(b=>b.classList.toggle('on',b.dataset.l===l));
 if(S)paint();else meth()}
async function setLang(l){applyLang(l);try{await api('lang',{l})}catch(e){}}
function initLang(){let l=null;try{l=localStorage.getItem('lang')}catch(e){}
 if(!l){try{const c=((tg.initDataUnsafe.user||{}).language_code||'').slice(0,2).toLowerCase();if(I[c])l=c}catch(e){}}
 applyLang(l||'ar')}

function toast(t,k){const e=$('toast');e.textContent=t;e.className='toast on '+(k||'');clearTimeout(e._t);e._t=setTimeout(()=>e.className='toast',2800);try{tg.HapticFeedback.notificationOccurred(k==='err'?'error':'success')}catch(x){}}
async function api(p,body){const r=await fetch('/api/'+p,{method:body?'POST':'GET',headers:H,body:body?JSON.stringify(body):undefined});const d=await r.json().catch(()=>({error:'server'}));if(!r.ok&&!d.error)d.error='server';return d}
function render(d){S=d;
 if(d.lang&&I[d.lang]&&d.lang!==LANG)applyLang(d.lang);
 for(const i of ['usd','pts'])$(i).classList.remove('sk');
 $('usd').textContent=d.usd.toFixed(3)+' USDT';$('usd2').textContent=d.usd.toFixed(3)+' USDT';
 $('ads').textContent=d.ads_today+' / '+d.cap;$('tot').textContent=d.total_ads;
 $('bar').style.width=Math.min(100,d.ads_today/d.cap*100)+'%';
 $('chip').textContent='ID '+d.uid;$('refs').textContent=d.refs;$('link').textContent=d.ref_link;paint()}
function paint(){const d=S;if(!d){meth();return}gemPaint();musePaint();
 $('pts').textContent=d.points.toLocaleString('en',{maximumFractionDigits:2})+' '+t('pts');
 $('rate').textContent=t('rate',d.ppu.toLocaleString('en'));
 $('refpct').textContent=t('refpct',d.ref_percent);meth();
 $('hist').innerHTML=d.history.length?d.history.map(h=>'<div class="item"><div>'+h.usd+' USDT<small>'+({BINANCE_ID:'Binance',CASHPLUS:'Cash Plus',CIH:'CIH',BARID:'Barid Bank'}[h.network]||h.network)+' · '+h.ts.slice(0,10)+'</small></div><span class="st '+h.status+'">'+(t('st_'+h.status)||h.status)+'</span></div>').join(''):'<p class="note">'+t('t_nowd')+'</p>'}
async function load(){$('err').style.display='none';
 try{const d=await api('me');if(d.error)throw 0;render(d)}catch(e){$('err').style.display='block'}}
async function watch(){const b=$('w');b.disabled=true;
 try{
  const tk=await api('start',{});if(tk.error){toast(eMsg(tk.error),'err');b.disabled=false;return}
  try{const t=tk;await (__AD_SHOW_JS__)}catch(e){toast(t('t_nf'),'err');b.disabled=false;return}
  let d;for(let i=0;i<16;i++){d=await api('reward',{t:tk.token});if(!d.pending)break;await new Promise(z=>setTimeout(z,1500))}
  if(d.error||d.pending){toast(t('t_pend'),'');await load()}else{toast('+'+(+d.added).toFixed(2)+' '+t('pts'),'ok');await load()}
 }catch(e){toast(t('t_err'),'err')}
 const h=b.innerHTML;let n=10;b.disabled=true;const iv=setInterval(()=>{n--;if(n<=0){clearInterval(iv);b.innerHTML=h;b.disabled=false}else b.textContent='⏳ '+n+'s'},1000);b.textContent='⏳ '+n+'s'}
function meth(){const m=$('meth').value;$('nm').style.display=m==='BINANCE_ID'?'none':'block';$('addr').placeholder=t('p_'+m);
 const mn=m==='BINANCE_ID'?(S?S.minw:0.02)+' USDT':'~'+(S?S.min_mad:1)+' USD (10 MAD)';
 $('wnote').textContent=t('n_'+m)+' '+t('minw',mn);$('minw').textContent=t('minw',mn)}
async function withdraw(){const m=$('meth').value,id=$('addr').value.trim(),nm=$('nm').value.trim();
 if(m==='BINANCE_ID'&&!/^\\d{5,12}$/.test(id)){toast(t('t_badid'),'err');return}
 if(m!=='BINANCE_ID'&&nm.split(/\\s+/).length<2){toast(t('t_name'),'err');return}
 const msg=(m==='BINANCE_ID'?'Binance ID: '+id:$('meth').selectedOptions[0].text+'\\n'+nm+'\\n'+id)+'\\n\\n'+t('t_ok');
 const go=async()=>{const b=$('wb');b.disabled=true;
  const d=await api('withdraw',{method:m,name:nm,detail:id});
  if(d.error)toast(eMsg(d.error),'err');else{toast(t('t_sent'),'ok');$('addr').value='';$('nm').value=''}
  await load();b.disabled=false};
 try{tg.showConfirm(msg,ok=>{if(ok)go()})}catch(e){if(confirm(msg))go()}}
let AG=null;
const AGOFF=/not active|inactive|not found|moderat|disabled|blocked|block id|blockid|wrong block|invalid/i;
function agHide(){const b=$('ag');if(b)b.style.display='none';try{localStorage.setItem('agoff',String(Date.now()))}catch(e){}}
try{const t=+localStorage.getItem('agoff');if(t&&Date.now()-t<3600000)document.addEventListener('DOMContentLoaded',agHide)}catch(e){}
function agMsg(r){try{if(r&&typeof r==='object')return (r.description||r.message||'')+(r.state?' ['+r.state+']':'');return String(r||'')}catch(e){return ''}}
async function watchAg(){const b=$('ag');b.disabled=true;
 try{
  if(!window.Adsgram){toast(t('t_sdk'),'err');b.disabled=false;return}
  if(!AG)AG=window.Adsgram.init({blockId:"63558",debug:false});
  const tk=await api('ag_start',{});if(tk.error){toast(eMsg(tk.error),'err');b.disabled=false;return}
  let r;try{r=await AG.show()}catch(e){const m=agMsg(e);if(AGOFF.test(m)){agHide();toast(t('t_soon'),'err');return}toast(t('t_nf'),'err');b.disabled=false;setTimeout(()=>{b.disabled=false},3000);return}
  if(r&&r.done){const d=await api('ag_reward',{t:tk.token});if(d.error){toast(t('t_notrew'),'err')}else{toast('+'+(+d.added).toFixed(2)+' '+t('pts'),'ok');await load()}}
  else{const m=agMsg(r);if(AGOFF.test(m)){agHide();toast(t('t_soon'),'err')}else toast(t('t_notdone'),'err')}}
 catch(e){toast(t('t_nf'),'err')}
 setTimeout(()=>b.disabled=false,5000)}
let TADS=null,TT=null,TDONE=null;
function initTads(){try{TADS=window.tads.init({widgetId:13678,type:'fullscreen',debug:false,
 onShowReward:async()=>{const tt=TT;if(!tt){toast(t('t_notdone'),'err');return}TT=null;let d;try{d=await api('tads_reward',{t:tt})}catch(e){d={error:'net'}}
  if(d.error){toast(t('t_notrew'),'err')}else{toast('+'+(+d.added).toFixed(2)+' '+t('pts'),'ok');await load()}},
 onAdsNotFound:()=>{toast(t('t_nf'),'err');TT=null}})}catch(e){TADS=null}}
async function watchTads(){const b=$('tw');b.disabled=true;
 try{if(!TADS)initTads();if(!TADS){toast(t('t_nf'),'err');b.disabled=false;return}
  const tk=await api('tads_start',{});if(tk.error){toast(eMsg(tk.error),'err');b.disabled=false;return}
  TT=tk.token;
  // keep the token until the reward callback fires: it can arrive after showAd settles, when the user closes the ad
  try{await TADS.showAd()}catch(e){const m=(e&&e.message)||String(e);if(/no ad|too many|not found/i.test(m)){TT=null;toast(t('t_nf'),'err')}}
 }catch(e){TT=null;toast(t('t_nf'),'err')}
 setTimeout(()=>b.disabled=false,5000)}
function support(){const u='__SUPPORT_URL__?text='+encodeURIComponent(t('sup_msg',S?S.uid:''));try{tg.openLink(u)}catch(e){window.open(u,'_blank')}}
function gemPaint(){if(!S||S.gem_inv===undefined)return;const i=Math.min(S.gem_inv,10),a=Math.min(S.gem_ads,150);
 $('gemp').textContent=t('gem_prog',i).replace('{1}',a);$('gembar').style.width=Math.round((i/10+a/150)/2*100)+'%';
 const ok=S.gem_inv>=10&&S.gem_ads>=150;const b=$('gemb');b.style.display=(ok||S.gem_claimed)?'block':'none';
 if(S.gem_claimed){b.disabled=true;b.textContent=t('gem_done')}else{b.disabled=false;b.textContent=t('gem_btn')}}
async function gemClaim(){const b=$('gemb');b.disabled=true;try{const d=await api('gem_claim',{});if(d.error&&d.error!=='already'){toast(t('t_err'),'err');b.disabled=false}else{toast(t('gem_done'),'ok');await load()}}catch(e){toast(t('t_err'),'err');b.disabled=false}}
function musePaint(){if(!S||S.muse_refs===undefined)return;const need=S.muse_need||20,an=S.muse_ads_need||150;
 const i=Math.min(S.muse_refs,need),a=Math.min(S.muse_ads,an);
 $('musep').textContent=t('muse_prog',i).replace('{1}',a);$('musebar').style.width=Math.round((i/need+a/an)/2*100)+'%';
 const ok=S.muse_refs>=need&&S.muse_ads>=an;const b=$('museb'),w=$('musewa');
 w.style.display=(ok&&!S.muse_claimed)?'block':'none';b.style.display=(ok||S.muse_claimed)?'block':'none';
 if(S.muse_claimed){b.disabled=true;b.textContent=t('muse_done');w.style.display='none'}
 else{b.disabled=false;b.textContent=t('muse_btn')}}
async function museClaim(){const b=$('museb'),w=$('musewa');const wa=String(w.value||'').trim().replace(/[ .\-]/g,'');
 if(!/^(?:\\+?212|0)[5-7]\\d{8}$/.test(wa)){toast(t('muse_wabad'),'err');return}
 b.disabled=true;
 try{const d=await api('muse_claim',{wa});if(d.error==='already'||d.error==='not_ready'){await load();toast(d.error==='already'?t('muse_done'):t('t_err'),d.error==='already'?'ok':'err')}
 else if(d.error){toast(eMsg(d.error),'err');b.disabled=false}else{toast(t('muse_done'),'ok');w.value='';await load()}}
 catch(e){toast(t('t_err'),'err');b.disabled=false}}
function openSheet(){$('sheetbg').style.display='block';$('sheet').style.display='block'}
function closeSheet(){$('sheetbg').style.display='none';$('sheet').style.display='none'}
function copyLink(){const ok=()=>toast(t('t_copied'),'ok');const fb=()=>{try{const x=document.createElement('textarea');x.value=S.ref_link;x.style.position='fixed';x.style.opacity='0';document.body.appendChild(x);x.select();document.execCommand('copy');document.body.removeChild(x);ok()}catch(e){toast(S.ref_link)}};try{navigator.clipboard.writeText(S.ref_link).then(ok).catch(fb)}catch(e){fb()}}
function share(){tg.openTelegramLink('https://t.me/share/url?url='+encodeURIComponent(S.ref_link)+'&text='+encodeURIComponent(t('share_msg')))}
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tab,.pg').forEach(x=>x.classList.remove('on'));t.classList.add('on');$(t.dataset.p).classList.add('on');try{tg.HapticFeedback.selectionChanged()}catch(e){}});
initLang();load();
setTimeout(()=>{try{Promise.resolve(__AD_INAPP_JS__).catch(()=>{})}catch(e){}},5000);
</script></body></html>`;
