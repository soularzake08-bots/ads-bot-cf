import { PAGE } from "./page.js";
import { LOGO } from "./logo.js";

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
async function hmac(key, msg) {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(msg)));
}
async function whSecret(env) { return hex(await crypto.subtle.digest("SHA-256", enc.encode("wh:" + env.BOT_TOKEN))); }

const num = (env, k, d) => Number(env[k] ?? d);
const cfg = (env) => ({
  ADMIN: Number(env.ADMIN_ID), PPA: num(env, "POINTS_PER_AD", 10), PPU: num(env, "POINTS_PER_USD", 20000),
  MINW: num(env, "MIN_WITHDRAW_USD", 2), CAP: num(env, "DAILY_AD_CAP", 40), CD: num(env, "AD_COOLDOWN_SEC", 45),
  REF: num(env, "REF_PERCENT", 10),
});

// ---- Neon over HTTPS (no driver needed) ----
let ready = false;
async function sql(env, query, params = []) {
  const cs = ((env.DATABASE_URL || "").match(/postgres(?:ql)?:\/\/[^\s'"]+/) || [""])[0];
  const host = (cs.match(/@([^\/?:]+)/) || [])[1];
  if (!host) throw new Error("db url bad format, len " + (env.DATABASE_URL || "").length);
  const r = await fetch(`https://${host}/sql`, {
    method: "POST",
    headers: { "Neon-Connection-String": cs, "Content-Type": "application/json" },
    body: JSON.stringify({ query, params }),
  });
  if (!r.ok) throw new Error("db " + r.status + " " + (await r.text()).slice(0, 200));
  return (await r.json()).rows || [];
}
async function init(env) {
  if (ready) return;
  await sql(env, `create table if not exists users(id bigint primary key, points bigint default 0, ref_by bigint,
    ads_today int default 0, day date default current_date, last_ad double precision default 0, total_ads int default 0)`);
  await sql(env, `create table if not exists withdrawals(id serial primary key, uid bigint, usd numeric, points bigint,
    address text, network text, status text default 'pending', ts timestamptz default now())`);
  await sql(env, `create table if not exists ad_tokens(uid bigint primary key, token text, ts double precision)`);
  ready = true;
}
async function getUser(env, uid) {
  await sql(env, "insert into users(id) values($1) on conflict do nothing", [uid]);
  await sql(env, "update users set ads_today=0, day=current_date where id=$1 and day<current_date", [uid]);
  const r = (await sql(env, "select * from users where id=$1", [uid]))[0];
  return { ...r, id: Number(r.id), points: Number(r.points), ads_today: Number(r.ads_today), last_ad: Number(r.last_ad), ref_by: r.ref_by ? Number(r.ref_by) : null };
}

// ---- Telegram ----
async function tg(env, method, p) {
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(p),
  });
  return r.json().catch(() => ({}));
}
async function checkInit(env, init) {
  const p = new URLSearchParams(init); const h = p.get("hash"); p.delete("hash");
  if (!h) return null;
  const s = [...p.entries()].sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => `${k}=${v}`).join("\n");
  const key = await hmac(enc.encode("WebAppData"), env.BOT_TOKEN);
  const sig = hex(await hmac(key, s));
  if (sig !== h) return null;
  if (Date.now() / 1000 - Number(p.get("auth_date") || 0) > 86400) return null;
  return JSON.parse(p.get("user")).id;
}
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
let _bn;
async function botName(env) { if (!_bn) _bn = (await tg(env, "getMe", {})).result.username; return _bn; }
const view = (c, u) => ({ points: u.points, usd: Math.round((u.points / c.PPU) * 1000) / 1000 });

async function apiRoute(env, route, init, body) {
  const c = cfg(env);
  const uid = await checkInit(env, init);
  if (!uid) return json({ error: "auth" }, 401);
  await init_(env);
  const u = await getUser(env, uid);
  if (route === "api/me") {
    const refs = Number((await sql(env, "select count(*) n from users where ref_by=$1", [uid]))[0].n);
    const hist = (await sql(env, "select usd,network,status,ts from withdrawals where uid=$1 order by id desc limit 8", [uid])).map((h) => ({ usd: Number(h.usd), network: h.network, status: h.status, ts: String(h.ts) }));
    return json({ ...view(c, u), uid, ads_today: u.ads_today, cap: c.CAP, total_ads: Number(u.total_ads || 0), ppa: c.PPA, ppu: c.PPU, minw: c.MINW,
      refs, ref_percent: c.REF, ref_link: `https://t.me/${await botName(env)}?start=${uid}`, history: hist });
  }
  if (route === "api/withdraw") {
    const net = String(body.network || "").toUpperCase(); const addr = String(body.address || "").trim();
    if (net === "TRC20" ? !/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(addr) : net === "BEP20" ? !/^0x[0-9a-fA-F]{40}$/.test(addr) : true)
      return json({ error: "عنوان غير صحيح · Invalid address" });
    const usd = u.points / c.PPU;
    if (usd < c.MINW) return json({ error: `الرصيد ناقص · Minimum ${c.MINW} USDT` });
    if ((await sql(env, "select 1 x from withdrawals where uid=$1 and status='pending'", [uid]))[0]) return json({ error: "عندك طلب قيد المعالجة · Pending request exists" });
    const ok = (await sql(env, "update users set points=0 where id=$1 and points=$2 returning 1 x", [uid, u.points]))[0];
    if (!ok) return json({ error: "حاول مرة أخرى · Try again" });
    const w = (await sql(env, "insert into withdrawals(uid,usd,points,address,network) values($1,$2,$3,$4,$5) returning id", [uid, Math.round(usd * 1000) / 1000, u.points, addr, net]))[0].id;
    await tg(env, "sendMessage", { chat_id: c.ADMIN, text: `طلب سحب #${w}\nUser ${uid}\n${usd.toFixed(3)} USDT\n${net}\n${addr}`,
      reply_markup: { inline_keyboard: [[{ text: "✅ تخلص", callback_data: `paid:${w}` }, { text: "❌ رفض (رجع النقاط)", callback_data: `rej:${w}` }]] } });
    return json({ ok: true });
  }
  if (route === "api/start") {
    if (u.ads_today >= c.CAP) return json({ error: "وصلت الحد اليومي / Daily limit reached" });
    if (Date.now() / 1000 - u.last_ad < c.CD) return json({ error: "تمهل قليلا / Wait a bit" });
    const t = hex(crypto.getRandomValues(new Uint8Array(8)));
    await sql(env, "insert into ad_tokens(uid,token,ts) values($1,$2,$3) on conflict(uid) do update set token=excluded.token, ts=excluded.ts", [uid, t, Date.now() / 1000]);
    return json({ token: t });
  }
  if (route === "api/reward") {
    const tk = (await sql(env, "delete from ad_tokens where uid=$1 returning *", [uid]))[0];
    if (!tk || tk.token !== body.t || Date.now() / 1000 - Number(tk.ts) < 8) return json({ error: "invalid" });
    if (u.ads_today >= c.CAP) return json({ error: "limit" });
    await sql(env, "update users set points=points+$1, ads_today=ads_today+1, total_ads=total_ads+1, last_ad=$2 where id=$3", [c.PPA, Date.now() / 1000, uid]);
    if (u.ref_by) await sql(env, "update users set points=points+$1 where id=$2", [Math.floor((c.PPA * c.REF) / 100), u.ref_by]);
    const d = view(c, await getUser(env, uid)); d.added = c.PPA;
    return json(d);
  }
  return json({ error: "nf" }, 404);
}
const init_ = init;

let SUP = "https://wa.me/212769904059";
const kb = (origin) => ({ inline_keyboard: [[{ text: "▶️ شاهد الإعلانات واربح", web_app: { url: origin + "/app" } }], [{ text: "💬 دعم / Support", url: SUP }]] });

async function onMessage(env, m, origin) {
  const c = cfg(env); const uid = m.from.id; const chat = m.chat.id; const txt = (m.text || "").trim();
  if (!txt) return;
  const parts = txt.split(/\s+/); const cmd = parts[0].split("@")[0].toLowerCase();
  if (cmd === "/start") {
    const ex = (await sql(env, "select 1 x from users where id=$1", [uid]))[0];
    await getUser(env, uid);
    if (!ex && parts[1] && /^\d+$/.test(parts[1]) && Number(parts[1]) !== uid)
      await sql(env, "update users set ref_by=$1 where id=$2", [Number(parts[1]), uid]);
    const me = (await tg(env, "getMe", {})).result.username;
    await tg(env, "sendMessage", { chat_id: chat, reply_markup: kb(origin), text:
      "مرحبا! شاهد إعلانات واجمع نقاط، وبدلها بـ USDT.\n" +
      `رابط الدعوة ديالك (10% من أرباح اللي تدعو):\nhttps://t.me/${me}?start=${uid}\n/balance الرصيد | /withdraw السحب` });
  } else if (cmd === "/support") {
    await tg(env, "sendMessage", { chat_id: chat, text: "💬 للدعم تواصل معنا على واتساب\nFor help, contact us on WhatsApp", reply_markup: { inline_keyboard: [[{ text: "💬 دعم / Support", url: SUP }]] } });
  } else if (cmd === "/balance") {
    const v = view(c, await getUser(env, uid));
    await tg(env, "sendMessage", { chat_id: chat, reply_markup: kb(origin), text: `النقاط: ${v.points} ≈ ${v.usd} USDT\nأقل سحب: ${c.MINW} USDT` });
  } else if (cmd === "/withdraw") {
    if (parts.length !== 3 || !["TRC20", "BEP20"].includes(parts[1].toUpperCase()))
      return tg(env, "sendMessage", { chat_id: chat, text: "الاستعمال: /withdraw TRC20 عنوان_المحفظة\nأو: /withdraw BEP20 عنوان_المحفظة\n(عنوان USDT من Binance، تأكد من الشبكة)" });
    const u = await getUser(env, uid); const usd = u.points / c.PPU;
    if (usd < c.MINW) return tg(env, "sendMessage", { chat_id: chat, text: `الرصيد ناقص. أقل سحب ${c.MINW} USDT، عندك ${usd.toFixed(3)}` });
    if ((await sql(env, "select 1 x from withdrawals where uid=$1 and status='pending'", [uid]))[0])
      return tg(env, "sendMessage", { chat_id: chat, text: "عندك طلب سحب قيد المعالجة." });
    const ok = (await sql(env, "update users set points=0 where id=$1 and points=$2 returning 1 x", [uid, u.points]))[0];
    if (!ok) return;
    const net = parts[1].toUpperCase();
    const w = (await sql(env, "insert into withdrawals(uid,usd,points,address,network) values($1,$2,$3,$4,$5) returning id", [uid, Math.round(usd * 1000) / 1000, u.points, parts[2], net]))[0].id;
    await tg(env, "sendMessage", { chat_id: chat, text: "تسجل طلب السحب. غادي يتخلص يدويا قريبا." });
    await tg(env, "sendMessage", { chat_id: c.ADMIN, text: `طلب سحب #${w}\nUser ${uid}\n${usd.toFixed(3)} USDT\n${net}\n${parts[2]}`,
      reply_markup: { inline_keyboard: [[{ text: "✅ تخلص", callback_data: `paid:${w}` }, { text: "❌ رفض (رجع النقاط)", callback_data: `rej:${w}` }]] } });
  } else if (cmd === "/stats" && uid === c.ADMIN) {
    const r = (await sql(env, "select count(*) n, coalesce(sum(total_ads),0) a, coalesce(sum(points),0) p from users"))[0];
    await tg(env, "sendMessage", { chat_id: chat, text: `users ${r.n} | ads watched ${r.a} | unpaid points ${r.p} (~${(Number(r.p) / c.PPU).toFixed(2)} USDT)` });
  }
}

async function onCallback(env, cb) {
  const c = cfg(env);
  if (cb.from.id !== c.ADMIN) return tg(env, "answerCallbackQuery", { callback_query_id: cb.id });
  const [act, wid] = cb.data.split(":");
  const w = (await sql(env, "update withdrawals set status=$1 where id=$2 and status='pending' returning *", [act === "paid" ? "paid" : "rejected", Number(wid)]))[0];
  if (!w) return tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "done already" });
  if (act === "paid") await tg(env, "sendMessage", { chat_id: Number(w.uid), text: `تخلصتي ${w.usd} USDT ✅` });
  else {
    await sql(env, "update users set points=points+$1 where id=$2", [Number(w.points), Number(w.uid)]);
    await tg(env, "sendMessage", { chat_id: Number(w.uid), text: "تم رفض السحب، رجعت النقاط." });
  }
  await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: act });
  const m = cb.message;
  await tg(env, "editMessageText", { chat_id: m.chat.id, message_id: m.message_id, text: m.text + `\n=> ${act}` });
}

export default {
  async fetch(request, env, ctx) {
    SUP = "https://wa.me/" + String(env.SUPPORT_WA || "212769904059").replace(/\D/g, "");
    const url = new URL(request.url); const route = url.pathname.replace(/^\/+|\/+$/g, "");
    try {
      if (route === "app")
        return new Response(PAGE.replace("__SUPPORT_URL__", () => SUP).replace("__AD_SCRIPT_TAG__", () => env.AD_SCRIPT_TAG || "").replace("__AD_SHOW_JS__", env.AD_SHOW_JS || "Promise.reject()"),
          { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
      if (route === "setup") {
        const r = await tg(env, "setWebhook", { url: url.origin + "/wh", secret_token: await whSecret(env), drop_pending_updates: true });
        await tg(env, "setChatMenuButton", { menu_button: { type: "web_app", text: "Watch ads", web_app: { url: url.origin + "/app" } } });
        const out = { webhook: r.ok };
        const NAME = "Earn Ads | اربح USDT";
        const SHORT = "شاهد إعلانات قصيرة واربح نقاط تتبدل بـ USDT. Watch ads, earn USDT.";
        const DESC = "💰 اربح USDT بمشاهدة إعلانات قصيرة\n\n▶️ شاهد إعلان واجمع النقاط\n👥 ادع أصدقاءك واربح 10% من أرباحهم\n💸 اسحب أرباحك USDT على Binance\n\nWatch short ads, collect points, and cash out in USDT to Binance. Tap Start!";
        for (const [lang, extra] of [[undefined, {}], ["ar", {}]]) {
          const l = lang ? { language_code: lang } : {};
          out["name" + (lang || "")] = (await tg(env, "setMyName", { name: NAME, ...l })).ok;
          out["short" + (lang || "")] = (await tg(env, "setMyShortDescription", { short_description: SHORT, ...l })).ok;
          out["desc" + (lang || "")] = (await tg(env, "setMyDescription", { description: DESC, ...l })).ok;
          out["cmds" + (lang || "")] = (await tg(env, "setMyCommands", { commands: [
            { command: "start", description: lang === "ar" ? "ابدأ" : "Start" },
            { command: "balance", description: lang === "ar" ? "رصيدي" : "My balance" },
            { command: "withdraw", description: lang === "ar" ? "سحب USDT" : "Withdraw USDT" },
            { command: "support", description: lang === "ar" ? "دعم" : "Support" }], ...l })).ok;
        }
        try {
          const bin = Uint8Array.from(atob(LOGO), (ch) => ch.charCodeAt(0));
          const fd = new FormData();
          fd.append("photo", JSON.stringify({ type: "static", photo: "attach://logo" }));
          fd.append("logo", new Blob([bin], { type: "image/jpeg" }), "logo.jpg");
          const pr = await (await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/setMyProfilePhoto`, { method: "POST", body: fd })).json();
          out.photo = pr.ok ? true : pr.description;
        } catch (e) { out.photo = String(e); }
        return json(out);
      }
      if (route === "wh" && request.method === "POST") {
        if (request.headers.get("X-Telegram-Bot-Api-Secret-Token") !== (await whSecret(env))) return json({ error: "no" }, 403);
        const body = await request.json();
        await init_(env);
        ctx.waitUntil((async () => {
          try {
            if (body.message) await onMessage(env, body.message, url.origin);
            else if (body.callback_query) await onCallback(env, body.callback_query);
          } catch (e) { console.log("err", String(e)); }
        })());
        return json({ ok: true });
      }
      if (route.startsWith("api/")) {
        const body = request.method === "POST" ? await request.json().catch(() => ({})) : {};
        return await apiRoute(env, route, request.headers.get("X-Init") || "", body);
      }
      return new Response("ok");
    } catch (e) { console.log("fatal", String(e)); return json({ error: "server" }, 500); }
  },
};
