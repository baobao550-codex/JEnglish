// Đồng bộ tiến độ giữa các máy qua tài khoản JLife (bảng jenglish_data trên Supabase).
// Mỗi máy giữ "base" = bản đã đồng bộ lần cuối, nhờ đó gộp được khi hai máy cùng học lúc mất mạng.
(function(root){
"use strict";
const API = root.JE_SYNC_API || "https://pcxsevupsrcrzyzfhwhm.supabase.co";
const ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjeHNldnVwc3Jjcnp5emZod2htIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyMDA3MDMsImV4cCI6MjExMTc3NjcwM30.PEH4zud8YgHZAdGCznCNEudNCzy4rOkYJYGLn6rdnAI"; // khóa công khai, quyền do RLS quyết định
const KEY = "jenglish_sync";
const SHARED = ["unlockAll", "goal", "studyTime"];   // cài đặt đi theo tài khoản; giọng đọc, nền, API key… ở lại từng máy
const SKIP = ["lastP"];

// ---------- Gộp dữ liệu ----------
const canon = v => Array.isArray(v) ? "[" + v.map(x => canon(x === undefined ? null : x)).join() + "]"
  : v && typeof v === "object" ? "{" + Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => JSON.stringify(k) + ":" + canon(v[k])).join() + "}" : JSON.stringify(v === undefined ? null : v);
const same = (a, b) => canon(a) === canon(b);
const copy = v => JSON.parse(JSON.stringify(v));
const day = s => { const [y, m, d] = String(s || "1970-1-1").split("-").map(Number); return Date.UTC(y, m - 1, d) / 864e5; };

function pack(S){ // phần của tiến độ được gửi lên tài khoản
  const o = copy(S); SKIP.forEach(k => delete o[k]);
  o.settings = {}; SHARED.forEach(k => { if (S.settings && S.settings[k] !== undefined) o.settings[k] = S.settings[k]; });
  return o;
}
const three = (b, m, t) => same(m, b) ? t : m;
function eachKey(b, m, t, f){
  b = b || {}; m = m || {}; t = t || {}; const o = {};
  new Set([...Object.keys(m), ...Object.keys(t)]).forEach(k => { const v = f(b[k], m[k], t[k], k); if (v !== undefined) o[k] = v; });
  return o;
}
const both = f => (b, m, t) => m === undefined ? (b === undefined || !same(b, t) ? t : undefined) : t === undefined ? (b === undefined || !same(b, m) ? m : undefined) : same(m, t) ? m : f(b, m, t);
const best = (m, t) => eachKey(null, m, t, (_, x, y) => typeof (x === undefined ? y : x) === "object" ? best(x, y) : Math.max(x || 0, y || 0));
const PLAN = ["place", "goal", "planHist"];

function merge(base, m, t){
  const first = !base;               // hai bên chưa từng đồng bộ với nhau
  if (!first && (m.resetAt || 0) !== (t.resetAt || 0)) return copy((m.resetAt || 0) > (t.resetAt || 0) ? m : t); // xóa hoặc nhập lại tiến độ thắng dữ liệu cũ
  const b = base || {}, o = {};
  const add = (x, y, z) => first ? Math.max(y || 0, z || 0) : Math.max(0, (y || 0) + (z || 0) - (x || 0));
  new Set([...Object.keys(t), ...Object.keys(m)]).forEach(k => { const v = first ? (m[k] == null ? t[k] : t[k] == null ? m[k] : t[k]) : three(b[k], m[k], t[k]); if (v !== undefined) o[k] = v; });
  o.dayXp = eachKey(b.dayXp, m.dayXp, t.dayXp, add);
  o.xp = add(b.xp, m.xp, t.xp);
  o.scores = best(m.scores, t.scores);
  o.spk = best(m.spk, t.spk);
  o.srs = eachKey(b.srs, m.srs, t.srs, both((x, y, z) => x && same(x, y) ? z : x && same(x, z) ? y : y.d >= z.d ? y : z));
  o.drafts = eachKey(b.drafts, m.drafts, t.drafts, both((x, y, z) => x !== undefined && x === y ? z : x !== undefined && x === z ? y : String(y).length >= String(z).length ? y : z));
  o.plan = eachKey(b.plan, m.plan, t.plan, (x, y, z) => { x = x || []; y = y || []; z = z || []; return [...new Set([...y, ...z])].filter(k => x.includes(k) ? y.includes(k) && z.includes(k) : true).sort((p, q) => p - q); });
  o.settings = first ? {...m.settings, ...t.settings} : eachKey(b.settings, m.settings, t.settings, three);
  o.placeSeen = !!(m.placeSeen || t.placeSeen);
  // Cấp độ, mục tiêu và mốc lịch đi cùng nhau, không trộn nửa này nửa kia
  const pk = s => PLAN.map(k => s[k] === undefined ? null : s[k]), src = first ? (t.place != null || t.goal ? t : m) : same(pk(m), pk(b)) ? t : m;
  PLAN.forEach(k => { if (src[k] === undefined) delete o[k]; else o[k] = src[k]; });
  // Chuỗi ngày: lấy ngày học mới nhất, rồi đếm lại từ XP từng ngày của cả hai máy
  const a = day(m.lastDay) >= day(t.lastDay) ? m : t, c = a === m ? t : m;
  o.lastDay = a.lastDay || null; o.streak = a.streak || 0;
  if (o.lastDay) {
    const on = new Set(Object.keys(o.dayXp).filter(k => o.dayXp[k] > 0).map(day)); let n = 0, d = day(o.lastDay); while (on.has(d - n)) n++;
    o.streak = Math.max(o.streak, n, c.lastDay === a.lastDay ? c.streak || 0 : 0);
  }
  const r = Math.max(m.resetAt || 0, t.resetAt || 0); if (r) o.resetAt = r;
  return copy(o);
}

// ---------- Kết nối ----------
function create(app){ // app: {get, set, blank, changed}
  let M = {}; try { M = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const st = {busy: false, err: "", offline: false};
  let timer = null, again = false, gen = 0, refreshing = null;
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(M)); } catch (e) {} if (root.jeMirror) root.jeMirror(); };
  const fail = (msg, kind) => Object.assign(new Error(msg), {kind});
  async function http(path, opt){
    const ctl = new AbortController(), h = setTimeout(() => ctl.abort(), 20000);
    try {
      const r = await fetch(API + path, {...opt, signal: ctl.signal, cache: "no-store"}), text = await r.text(); let j = null; try { j = text ? JSON.parse(text) : null; } catch (e) {}
      return {status: r.status, ok: r.ok, j};
    } catch (e) { throw fail("Không có mạng", "net"); } finally { clearTimeout(h); }
  }
  function signOut(msg){ M.sess = null; gen++; keep(); st.err = msg || ""; }
  function refresh(){
    return refreshing = refreshing || (async () => {
      const g = gen, r = await http("/auth/v1/token?grant_type=refresh_token", {method: "POST", headers: {apikey: ANON, "Content-Type": "application/json"}, body: JSON.stringify({refresh_token: M.sess.refresh})});
      if (g !== gen) throw fail("", "stop");
      if (!r.ok) { if (r.status >= 500 || r.status === 429) throw fail("Máy chủ JLife đang bận", "net"); signOut("Phiên đăng nhập đã hết, hãy đăng nhập lại."); throw fail(st.err, "auth"); }
      M.sess = {access: r.j.access_token, refresh: r.j.refresh_token, exp: Date.now() + r.j.expires_in * 1000}; keep();
    })().finally(() => { refreshing = null; });
  }
  async function rest(query, opt, retried){
    if (Date.now() > M.sess.exp - 60000) await refresh();
    const r = await http("/rest/v1/jenglish_data" + query, {...opt, headers: {apikey: ANON, Authorization: "Bearer " + M.sess.access, "Content-Type": "application/json", Prefer: "return=representation"}});
    if (r.status === 401 && !retried) { await refresh(); return rest(query, opt, true); }
    if (!r.ok && r.status !== 409) throw fail("Máy chủ đồng bộ trả về lỗi " + r.status, "net");
    return r;
  }
  async function round(g){ // trả về true khi hai bên đã khớp nhau
    const mine = "user_id=eq." + M.user.id, stop = () => { if (g !== gen) throw fail("", "stop"); };
    let r = await rest("?select=rev&" + mine); stop();
    let row = r.j[0];
    if (row && row.rev !== M.rev) { r = await rest("?select=rev,data&" + mine); stop(); row = r.j[0]; }
    if (row && row.data) {
      const {_p, ...data} = row.data;
      if (_p && _p === M.push) M.base = data; // chính là lần gửi trước của máy này mà chưa kịp nhận trả lời: đừng cộng lần nữa
      const now = pack(app.get()), next = merge(M.base, now, data);
      M.base = data; M.rev = row.rev;
      if (!same(now, next)) app.set(next);
      keep();
    }
    const send = pack(app.get());
    if (row && M.base && same(send, M.base)) return true;
    M.push = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); keep();
    const body = {data: {...send, _p: M.push}, rev: row ? row.rev + 1 : 1, updated_at: new Date().toISOString()};
    r = row ? await rest("?select=rev&" + mine + "&rev=eq." + row.rev, {method: "PATCH", body: JSON.stringify(body)})
      : await rest("?select=rev", {method: "POST", body: JSON.stringify({...body, user_id: M.user.id})});
    stop();
    if (r.status === 409 || !r.j || !r.j.length) return false; // máy kia vừa ghi trước: tải về gộp lại
    M.base = send; M.rev = r.j[0].rev; keep();
    return same(pack(app.get()), send);
  }
  async function run(){
    if (!M.sess) return;
    if (st.busy) { again = true; return; }
    clearTimeout(timer); timer = null; st.busy = true; again = false; app.changed();
    try {
      const g = gen; let ok = false; for (let i = 0; i < 6 && !ok; i++) ok = await round(g);
      if (!ok) again = true;
      M.last = Date.now(); keep(); st.err = ""; st.offline = false;
    } catch (e) { if (e.kind === "net") { st.offline = e.message === "Không có mạng"; st.err = st.offline ? "" : e.message; } else if (!e.kind) st.err = "Đồng bộ lỗi: " + e.message; }
    st.busy = false; app.changed(); if (again) touch();
  }
  function touch(){ if (!M.sess) return; clearTimeout(timer); timer = setTimeout(run, 2500); }
  async function login(name, pass){
    let r;
    try { r = await http("/functions/v1/account", {method: "POST", headers: {apikey: ANON, Authorization: "Bearer " + ANON, "Content-Type": "application/json"}, body: JSON.stringify({action: "login", login: name, password: pass})}); }
    catch (e) { return "Không kết nối được máy chủ JLife. Kiểm tra mạng Internet."; }
    if (!r.j || r.j.error || !r.j.session) return r.j && r.j.error || "Không đăng nhập được, thử lại sau ít phút.";
    const u = r.j.user; gen++;
    if (M.owner && M.owner !== u.id) { // tiến độ trên máy là của tài khoản khác: cất riêng, không trộn hai người vào nhau
      try { localStorage.setItem("jenglish_prev_" + M.owner, JSON.stringify(app.get())); } catch (e) {}
      app.set(app.blank()); M.base = null; M.rev = null;
    }
    M = {...M, owner: u.id, user: {id: u.id, username: u.username, fullName: u.fullName}, sess: r.j.session, last: null}; st.err = ""; keep();
    await run(); return "";
  }
  async function logout(){ await run(); signOut(); app.changed(); }
  const wake = () => { if (document.visibilityState === "visible") run(); else if (timer) run(); };
  document.addEventListener("visibilitychange", wake); addEventListener("online", wake);
  setInterval(() => { if (document.visibilityState === "visible" && M.sess && !st.busy) run(); }, 60000);
  setTimeout(run, 800);
  return {login, logout, run, touch, st, get user(){ return M.sess ? M.user : null; }, get last(){ return M.last; }};
}
root.JESync = {merge, pack, same, create};
if (typeof module !== "undefined") module.exports = root.JESync;
})(typeof window !== "undefined" ? window : globalThis);
