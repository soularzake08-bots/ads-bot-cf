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
  MINW: num(env, "MIN_WITHDRAW_USD", 2), SHARE: num(env, "POINT_SHARE_PCT", 50), MINMAD: num(env, "MIN_MAD_USD", 1), TADSP: num(env, "TADS_POINTS", 2), TADSCAP: num(env, "TADS_DAILY_CAP", 10), TADSCD: num(env, "TADS_COOLDOWN_SEC", 30), AGP: num(env, "ADSGRAM_POINTS", 2), AGCAP: num(env, "ADSGRAM_DAILY_CAP", 10), MADRATE: num(env, "MAD_PER_USD", 10), CAP: num(env, "DAILY_AD_CAP", 40), CD: num(env, "AD_COOLDOWN_SEC", 45),
  REF: num(env, "REF_PERCENT", 10),
  MUSEREFS: num(env, "MUSE_REFS", 20), MUSEADS: num(env, "MUSE_ADS", 150), MUSEMIN: num(env, "MUSE_REF_MIN_ADS", 0),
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
  await sql(env, `create table if not exists ad_starts(token text primary key, uid bigint, ts double precision, pts bigint)`);
  await sql(env, `create table if not exists ad_events(ymid text, ev text, primary key(ymid, ev))`);
  await sql(env, `alter table users add column if not exists created timestamptz default now()`);
  await sql(env, "alter table users add column if not exists tads_today int default 0");
  await sql(env, "alter table users add column if not exists tads_last double precision default 0");
  await sql(env, "alter table users add column if not exists lang text");
  await sql(env, "alter table users add column if not exists ag_today int default 0");
  await sql(env, "alter table users add column if not exists ag_last double precision default 0");
  await sql(env, `create table if not exists gem_claims(uid bigint primary key, ts timestamptz default now())`);
  await sql(env, `create table if not exists muse_claims(uid bigint primary key, wa text, refs int, ads int, done boolean default false, ts timestamptz default now())`);
  await sql(env, `create table if not exists ag_tokens(uid bigint primary key, token text, ts double precision)`);
  await sql(env, `create table if not exists tads_tokens(uid bigint primary key, token text, ts double precision)`);
  const dt = (await sql(env, "select data_type from information_schema.columns where table_name='users' and column_name='points'"))[0];
  if (dt && dt.data_type !== "numeric") {
    await sql(env, "alter table users alter column points type numeric(20,4)");
    await sql(env, "alter table withdrawals alter column points type numeric(20,4)");
    await sql(env, "alter table ad_starts alter column pts type numeric(20,4)");
  }
  ready = true;
}
async function getUser(env, uid) {
  await sql(env, "insert into users(id) values($1) on conflict do nothing", [uid]);
  await sql(env, "update users set ads_today=0, tads_today=0, ag_today=0, day=current_date where id=$1 and day<current_date", [uid]);
  const r = (await sql(env, "select * from users where id=$1", [uid]))[0];
  return { ...r, id: Number(r.id), points: Number(r.points), ads_today: Number(r.ads_today), last_ad: Number(r.last_ad), tads_today: Number(r.tads_today || 0), ag_today: Number(r.ag_today || 0), ag_last: Number(r.ag_last || 0), tads_last: Number(r.tads_last || 0), ref_by: r.ref_by ? Number(r.ref_by) : null };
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

async function withdrawBlock(env, uid) {
  if (!(await sql(env, "select 1 x from users where id=$1 and created < now() - interval '24 hours'", [uid]))[0])
    return "الحساب لازم يكون عندو أكثر من 24 ساعة · Account must be older than 24h";
  if ((await sql(env, "select 1 x from withdrawals where uid=$1 and status<>'rejected' and ts > now() - interval '24 hours'", [uid]))[0])
    return "طلب سحب واحد كل 24 ساعة · One withdrawal per 24h";
  return null;
}
async function apiRoute(env, route, init, body) {
  const c = cfg(env);
  const uid = await checkInit(env, init);
  if (!uid) return json({ error: "auth" }, 401);
  await init_(env);
  const u = await getUser(env, uid);
  if (route === "api/me") {
    const refs = Number((await sql(env, "select count(*) n from users where ref_by=$1", [uid]))[0].n);
    const hist = (await sql(env, "select usd,network,status,ts from withdrawals where uid=$1 order by id desc limit 8", [uid])).map((h) => ({ usd: Number(h.usd), network: h.network, status: h.status, ts: String(h.ts) }));
    const gi = Number((await sql(env, "select count(*) n from users where ref_by=$1 and total_ads>=3", [uid]))[0].n);
    const gc = !!(await sql(env, "select 1 x from gem_claims where uid=$1", [uid]))[0];
    const mi = Number((await sql(env, "select count(*) n from users where ref_by=$1 and total_ads>=$2", [uid, c.MUSEMIN]))[0].n);
    const mc = !!(await sql(env, "select 1 x from muse_claims where uid=$1", [uid]))[0];
    return json({ ...view(c, u), gem_inv: gi, gem_ads: Number(u.total_ads || 0), gem_claimed: gc, muse_refs: mi, muse_ads: Number(u.total_ads || 0), muse_claimed: mc, muse_need: c.MUSEREFS, muse_ads_need: c.MUSEADS, uid, ads_today: u.ads_today, cap: c.CAP, total_ads: Number(u.total_ads || 0), ppa: c.PPA, ppu: c.PPU, minw: c.MINW,
      refs, ref_percent: c.REF, min_mad: c.MINMAD, tads_pts: c.TADSP, tads_cap: c.TADSCAP, tads_today: u.tads_today, ag_today: u.ag_today, ag_cap: c.AGCAP, lang: u.lang || null, ref_link: `https://t.me/${await botName(env)}?start=${uid}`, history: hist });
  }
  if (route === "api/withdraw") {
    const method = String(body.method || "BINANCE_ID").toUpperCase();
    const clean = (x, n) => String(x || "").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
    let addr, min, label;
    if (method === "BINANCE_ID") {
      addr = clean(body.detail, 20); min = c.MINW; label = "Binance ID: " + addr + "\n(تحويل داخلي · internal transfer)";
      if (!/^\d{5,12}$/.test(addr)) return json({ error: "رقم Binance ID غير صحيح (أرقام فقط) · Invalid Binance ID (digits only)" });
    } else if (method === "CASHPLUS" || method === "CIH" || method === "BARID") {
      const name = clean(body.name, 60);
      if (name.length < 5 || name.split(" ").length < 2) return json({ error: "اكتب الاسم الكامل · Enter your full name" });
      const raw = clean(body.detail, 40).replace(/[ .-]/g, "");
      min = c.MINMAD;
      if (method === "CASHPLUS") {
        if (!/^(?:\+212|0)[5-7]\d{8}$/.test(raw)) return json({ error: "رقم الهاتف غير صحيح · Invalid phone number" });
        addr = name + " | " + raw; label = "Cash Plus\nالاسم / Name: " + name + "\nالهاتف / Phone: " + raw;
      } else {
        if (!/^\d{24}$/.test(raw)) return json({ error: "RIB لازم يكون 24 رقم · RIB must be 24 digits" });
        addr = name + " | " + raw; label = (method === "CIH" ? "CIH Bank" : "Barid Bank") + "\nالاسم / Name: " + name + "\nRIB: " + raw;
      }
    } else return json({ error: "طريقة غير صحيحة · Invalid method" });
    const net = method; const usd = u.points / c.PPU;
    if (usd < min) return json({ error: method === "BINANCE_ID" ? `الرصيد ناقص · Minimum ${min} USDT` : `الرصيد ناقص · Minimum ~${min} USD (10 MAD)` });
    const blk = await withdrawBlock(env, uid); if (blk) return json({ error: blk });
    if ((await sql(env, "select 1 x from withdrawals where uid=$1 and status='pending'", [uid]))[0]) return json({ error: "عندك طلب قيد المعالجة · Pending request exists" });
    const ok = (await sql(env, "update users set points=0 where id=$1 and points=$2 returning 1 x", [uid, u.points]))[0];
    if (!ok) return json({ error: "حاول مرة أخرى · Try again" });
    const w = (await sql(env, "insert into withdrawals(uid,usd,points,address,network) values($1,$2,$3,$4,$5) returning id", [uid, Math.round(usd * 1000) / 1000, u.points, addr, net]))[0].id;
    await tg(env, "sendMessage", { chat_id: c.ADMIN, text: `طلب سحب #${w}\nUser ${uid}\n${usd.toFixed(3)} USD (~${(usd * c.MADRATE).toFixed(1)} MAD)\n${label}`,
      reply_markup: { inline_keyboard: [[{ text: "✅ تخلص", callback_data: `paid:${w}` }, { text: "❌ رفض (رجع النقاط)", callback_data: `rej:${w}` }]] } });
    return json({ ok: true });
  }
  if (route === "api/gem_claim") {
    const gi = Number((await sql(env, "select count(*) n from users where ref_by=$1 and total_ads>=3", [uid]))[0].n);
    if (gi < 10 || Number(u.total_ads || 0) < 150) return json({ error: "not_ready" });
    const ins = (await sql(env, "insert into gem_claims(uid) values($1) on conflict do nothing returning 1 x", [uid]))[0];
    if (!ins) return json({ error: "already" });
    await tg(env, "sendMessage", { chat_id: c.ADMIN, text: `طلب Gemini Pro (3 أشهر)\nUser ${uid}\nدعوات حقيقية: ${gi} | إعلانات: ${u.total_ads}\nسلمو يدويا.` });
    return json({ ok: true });
  }
  if (route === "api/muse_claim") {
    const wa = String(body.wa || "").replace(/[ .\-]/g, "");
    if (!/^(?:\+?212|0)[5-7]\d{8}$/.test(wa)) return json({ error: "رقم واتساب غير صحيح · Invalid WhatsApp number" });
    const gi = Number((await sql(env, "select count(*) n from users where ref_by=$1 and total_ads>=$2", [uid, c.MUSEMIN]))[0].n);
    const ads = Number(u.total_ads || 0);
    if (gi < c.MUSEREFS || ads < c.MUSEADS) return json({ error: "not_ready" });
    const ins = (await sql(env, "insert into muse_claims(uid,wa,refs,ads) values($1,$2,$3,$4) on conflict do nothing returning ts", [uid, wa, gi, ads]))[0];
    if (!ins) return json({ error: "already" });
    await tg(env, "sendMessage", { chat_id: c.ADMIN, text: `طلب Muse AI 1 مليار\nUser ${uid}\nواتساب: ${wa}\nدعوات: ${gi}/${c.MUSEREFS} | إعلانات: ${ads}/${c.MUSEADS}\n${String(ins.ts).slice(0, 16)}\nصيفط ليه الحساب يدويا ف واتساب.`,
      reply_markup: { inline_keyboard: [[{ text: "✅ تم التسليم", callback_data: `muse:${uid}` }]] } });
    await tg(env, "sendMessage", { chat_id: uid, text: "تسجل طلبك ✅\nالحساب غادي يوصلك ف واتساب على الرقم اللي عطيتي. العملية يدوية، تقدر تاخد شي وقت.\n\nYour claim is registered ✅ the account arrives on WhatsApp. Manual delivery, it can take a while." });
    return json({ ok: true });
  }
  if (route === "api/lang") {
    const l = String(body.l || "");
    if (!["ar", "fr", "es", "en"].includes(l)) return json({ error: "bad" });
    await sql(env, "update users set lang=$1 where id=$2", [l, uid]);
    return json({ ok: true });
  }
  if (route === "api/ag_start") {
    if (u.ag_today >= c.AGCAP) return json({ error: "وصلت الحد اليومي / Daily limit reached" });
    if (Date.now() / 1000 - u.ag_last < c.TADSCD) return json({ error: "تمهل قليلا / Wait a bit" });
    const t = uid + "_" + hex(crypto.getRandomValues(new Uint8Array(8)));
    await sql(env, "insert into ag_tokens(uid,token,ts) values($1,$2,$3) on conflict(uid) do update set token=excluded.token, ts=excluded.ts", [uid, t, Date.now() / 1000]);
    return json({ token: t });
  }
  if (route === "api/ag_reward") {
    const tk = (await sql(env, "delete from ag_tokens where uid=$1 returning *", [uid]))[0];
    if (!tk || tk.token !== body.t || Date.now() / 1000 - Number(tk.ts) < 5) return json({ error: "invalid" });
    const ok = (await sql(env, "update users set points=points+$1, ag_today=ag_today+1, ag_last=$2 where id=$3 and ag_today<$4 returning 1 x", [c.AGP, Date.now() / 1000, uid, c.AGCAP]))[0];
    if (!ok) return json({ error: "limit" });
    const d = view(c, await getUser(env, uid)); d.added = c.AGP; return json(d);
  }
  if (route === "api/tads_start") {
    if (u.tads_today >= c.TADSCAP) return json({ error: "وصلت الحد اليومي / Daily limit reached" });
    if (Date.now() / 1000 - u.tads_last < c.TADSCD) return json({ error: "تمهل قليلا / Wait a bit" });
    const t = uid + "_" + hex(crypto.getRandomValues(new Uint8Array(8)));
    await sql(env, "insert into tads_tokens(uid,token,ts) values($1,$2,$3) on conflict(uid) do update set token=excluded.token, ts=excluded.ts", [uid, t, Date.now() / 1000]);
    return json({ token: t });
  }
  if (route === "api/tads_reward") {
    const tk = (await sql(env, "delete from tads_tokens where uid=$1 returning *", [uid]))[0];
    if (!tk || tk.token !== body.t || Date.now() / 1000 - Number(tk.ts) < 5) return json({ error: "invalid" });
    const ok = (await sql(env, "update users set points=points+$1, tads_today=tads_today+1, tads_last=$2 where id=$3 and tads_today<$4 returning 1 x", [c.TADSP, Date.now() / 1000, uid, c.TADSCAP]))[0];
    if (!ok) return json({ error: "limit" });
    const d = view(c, await getUser(env, uid)); d.added = c.TADSP; return json(d);
  }
  if (route === "api/start") {
    if (u.ads_today >= c.CAP) return json({ error: "وصلت الحد اليومي / Daily limit reached" });
    if (Date.now() / 1000 - u.last_ad < c.CD) return json({ error: "تمهل قليلا / Wait a bit" });
    const t = uid + "_" + hex(crypto.getRandomValues(new Uint8Array(8)));
    await sql(env, "insert into ad_starts(token,uid,ts) values($1,$2,$3)", [t, uid, Date.now() / 1000]);
    await sql(env, "update users set last_ad=$1 where id=$2", [Date.now() / 1000, uid]);
    return json({ token: t });
  }
  if (route === "api/reward") {
    // points are credited only by the Monetag postback; this just reports the result
    const r = (await sql(env, "select pts from ad_starts where token=$1 and uid=$2", [String(body.t || ""), uid]))[0];
    if (!r) return json({ error: "invalid" });
    if (r.pts === null || r.pts === undefined || Number(r.pts) <= 0) return json({ pending: true });
    const d = view(c, await getUser(env, uid)); d.added = Number(r.pts); return json(d);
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
    await tg(env, "sendMessage", { chat_id: chat, reply_markup: kb(origin), text: "للسحب: افتح التطبيق ← تبويب السحب، وأدخل Binance ID (رقم UID) ديالك.\nTo withdraw: open the app, Withdraw tab, and enter your Binance ID (UID number)." });
  } else if (cmd === "/pending" && uid === c.ADMIN) {
    const ws = await sql(env, "select id,uid,usd,address,network from withdrawals where status='pending' order by id limit 20");
    if (!ws.length) return tg(env, "sendMessage", { chat_id: chat, text: "لا توجد طلبات سحب · No pending withdrawals" });
    for (const w of ws)
      await tg(env, "sendMessage", { chat_id: chat, text: `طلب سحب #${w.id}\nUser ${w.uid}\n${Number(w.usd).toFixed(3)} USDT\n${w.network} | ${w.address}`,
        reply_markup: { inline_keyboard: [[{ text: "✅ تخلص", callback_data: `paid:${w.id}` }, { text: "❌ رفض (رجع النقاط)", callback_data: `rej:${w.id}` }]] } });
  } else if (cmd === "/dbg" && uid === c.ADMIN) {
    const id = Number(parts[1]) || uid; const now = Date.now() / 1000;
    const r = (await sql(env, "select points,ads_today,tads_today,ag_today,total_ads,last_ad,tads_last,ag_last from users where id=$1", [id]))[0] || {};
    const st = await sql(env, "select ts,pts from ad_starts where uid=$1 order by ts desc limit 6", [id]);
    const tt = await sql(env, "select ts from tads_tokens where uid=$1", [id]);
    const at = await sql(env, "select ts from ag_tokens where uid=$1", [id]);
    const ev = (await sql(env, "select count(*) n from ad_events"))[0].n;
    const age = (t) => Math.round(now - Number(t)) + "s";
    const txt = `user ${id}: pts ${r.points} | monetag today ${r.ads_today} total ${r.total_ads} | tads today ${r.tads_today} | adsgram today ${r.ag_today}\n` +
      `last starts (age:pts): ` + (st.map((x) => age(x.ts) + ":" + (x.pts === null ? "none" : x.pts)).join(", ") || "none") + `\n` +
      `open tads token: ${tt.length ? age(tt[0].ts) : "none"} | open adsgram token: ${at.length ? age(at[0].ts) : "none"} | postback events total ${ev}`;
    await tg(env, "sendMessage", { chat_id: chat, text: txt });
  } else if (cmd === "/recon" && uid === c.ADMIN) {
    const u = (await sql(env, "select count(*) n, coalesce(sum(points),0) p, coalesce(sum(tads_today),0) t, coalesce(sum(ag_today),0) a, coalesce(sum(total_ads),0) ads from users"))[0];
    const m = (await sql(env, "select count(*) n, coalesce(sum(pts),0) p from ad_starts where pts>0"))[0];
    const w = await sql(env, "select status, count(*) n, coalesce(sum(points),0) p, coalesce(sum(usd),0) d from withdrawals group by status");
    const wt = Object.fromEntries(w.map((x) => [x.status, x]));
    const nr = w.filter((x) => x.status !== "rejected" && x.status !== "rej");
    const wp = nr.reduce((a, x) => a + Number(x.p), 0);
    const ever = Number(u.p) + wp; const mp = Number(m.p);
    const resid = ever - mp;
    const usd = (x) => (x / c.PPU).toFixed(4);
    const monetagRev = mp / (c.PPU * c.SHARE / 100);
    const txt = `RECON (read-only)\nusers ${u.n} | monetag valued ads ${m.n}\n` +
      `points owed now (balances): ${Number(u.p).toFixed(1)} = ${usd(Number(u.p))} USD\n` +
      `withdrawals: ` + (w.map((x) => `${x.status} ${x.n} (${Number(x.d).toFixed(3)} USD)`).join(", ") || "none") + `\n` +
      `points ever credited (balances + non-rejected withdrawals): ${ever.toFixed(1)} = ${usd(ever)} USD\n` +
      `of which Monetag direct (postback, ${c.SHARE}%): ${mp.toFixed(1)} = ${usd(mp)} USD (provider est revenue ~${monetagRev.toFixed(4)} USD)\n` +
      `rest = TADS + AdsGram + referral bonus: ${resid.toFixed(1)} = ${usd(resid)} USD (no provider verified revenue)\n` +
      `client ads today: tads ${u.t} x${c.TADSP}, adsgram ${u.a} x${c.AGP} = ${(Number(u.t) * c.TADSP + Number(u.a) * c.AGP)} pts`;
    await tg(env, "sendMessage", { chat_id: chat, text: txt });
  } else if (cmd === "/muse" && uid === c.ADMIN) {
    const rs = await sql(env, "select uid,wa,refs,ads,done,ts from muse_claims order by ts desc limit 30");
    if (!rs.length) return tg(env, "sendMessage", { chat_id: chat, text: "لا توجد طلبات Muse · No Muse claims" });
    for (const r of rs)
      await tg(env, "sendMessage", { chat_id: chat, text: `Muse AI · User ${r.uid}\nواتساب: ${r.wa}\nدعوات ${r.refs} | إعلانات ${r.ads}\n${String(r.ts).slice(0, 16)} | ${r.done ? "✅ مسلم" : "⏳ معلق"}`,
        ...(r.done ? {} : { reply_markup: { inline_keyboard: [[{ text: "✅ تم التسليم", callback_data: `muse:${r.uid}` }]] } }) });
  } else if (cmd === "/botid" && uid === c.ADMIN) {
    const me = (await tg(env, "getMe", {})).result;
    await tg(env, "sendMessage", { chat_id: chat, text: `Bot id: ${me.id} (@${me.username})` });
  } else if (cmd === "/user" && uid === c.ADMIN) {
    const id = Number(parts[1]);
    if (!id) return tg(env, "sendMessage", { chat_id: chat, text: "Usage: /user <telegram id>" });
    const r = (await sql(env, "select * from users where id=$1", [id]))[0];
    if (!r) return tg(env, "sendMessage", { chat_id: chat, text: "User not found" });
    const refs = (await sql(env, "select count(*) n from users where ref_by=$1", [id]))[0].n;
    const ws = await sql(env, "select id,usd,network,status,ts from withdrawals where uid=$1 order by id desc limit 5", [id]);
    const st = (await sql(env, "select count(*) n, count(pts) k, coalesce(sum(pts),0) p from ad_starts where uid=$1", [id]))[0];
    await tg(env, "sendMessage", { chat_id: chat, text:
      `User ${id}\npoints ${r.points} (~${(Number(r.points) / c.PPU).toFixed(3)} USDT)\nads today ${r.ads_today}, total ${r.total_ads}\ncreated ${r.created}\nreferred by ${r.ref_by || "-"}, invited ${refs}\nad starts ${st.n}, confirmed ${st.k}, pts from confirmed ${st.p}\nwithdrawals: ` +
      (ws.length ? ws.map((w) => `#${w.id} ${Number(w.usd)} ${w.network} ${w.status}`).join(" | ") : "none") });
  } else if (cmd === "/stats" && uid === c.ADMIN) {
    const r = (await sql(env, "select count(*) n, coalesce(sum(total_ads),0) a, coalesce(sum(points),0) p from users"))[0];
    await tg(env, "sendMessage", { chat_id: chat, text: `users ${r.n} | ads watched ${r.a} | unpaid points ${r.p} (~${(Number(r.p) / c.PPU).toFixed(2)} USDT)` });
  }
}

async function onCallback(env, cb) {
  const c = cfg(env);
  if (cb.from.id !== c.ADMIN) return tg(env, "answerCallbackQuery", { callback_query_id: cb.id });
  if (String(cb.data || "").startsWith("muse:")) {
    const mu = Number(cb.data.split(":")[1]);
    await sql(env, "update muse_claims set done=true where uid=$1", [mu]);
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "done" });
    if (cb.message) await tg(env, "editMessageText", { chat_id: cb.message.chat.id, message_id: cb.message.message_id, text: cb.message.text + "\n=> ✅ مسلم" });
    return;
  }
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
        return new Response(PAGE.replace("__SUPPORT_URL__", () => SUP).replace("__AD_SCRIPT_TAG__", () => env.AD_SCRIPT_TAG || "").replace("__AD_SHOW_JS__", env.AD_SHOW_JS || "Promise.reject()").replace("__AD_INAPP_JS__", env.AD_INAPP_JS || "Promise.reject()"),
          { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
      if (route === "postback") {
        const q = url.searchParams; const sec = String(env.POSTBACK_SECRET || "");
        if (!sec || q.get("secret") !== sec) return new Response("no", { status: 403 });
        await init_(env);
        if (q.get("reward_event_type") !== "valued") return new Response("ok");
        const ymid = String(q.get("ymid") || ""); const ev = String(q.get("event_type") || "x").slice(0, 20);
        const st = (await sql(env, "select uid from ad_starts where token=$1 and ts > $2", [ymid, Date.now() / 1000 - 7200]))[0];
        if (!st) return new Response("ok");
        const uid = Number(st.uid); const tgid = q.get("telegram_id");
        if (tgid && /^\d+$/.test(tgid) && Number(tgid) !== uid) return new Response("ok");
        const first = (await sql(env, "insert into ad_events(ymid,ev) values($1,$2) on conflict do nothing returning 1 x", [ymid, ev]))[0];
        if (!first) return new Response("ok");
        const c = cfg(env); const price = Math.min(Math.max(Number(q.get("estimated_price")) || 0, 0), 0.5);
        const pts = Math.round(price * c.PPU * c.SHARE / 100 * 10000) / 10000; const imp = ev === "impression" ? 1 : 0;
        await sql(env, "update ad_starts set pts=coalesce(pts,0)+$1 where token=$2", [pts, ymid]);
        await getUser(env, uid);
        await sql(env, "update users set points=points+$1, ads_today=ads_today+$2, total_ads=total_ads+$2 where id=$3", [pts, imp, uid]);
        const rb = (await sql(env, "select ref_by from users where id=$1", [uid]))[0];
        if (rb && rb.ref_by) {
          const sp = Object.fromEntries(String(env.SPECIAL_REFS || "").split(",").map((x) => x.trim().split(":")).filter((x) => x[0] && x[1]));
          const pct = sp[String(rb.ref_by)] !== undefined ? Number(sp[String(rb.ref_by)]) : c.REF;
          await sql(env, "update users set points=points+$1 where id=$2", [Math.round(pts * pct / 100 * 10000) / 10000, Number(rb.ref_by)]);
        }
        return new Response("ok");
      }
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
