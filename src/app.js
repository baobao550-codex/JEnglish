// JEnglish – app logic (chạy hoàn toàn offline, lưu tiến độ trong localStorage)
(function(){
"use strict";
const LS = "jenglish_v1";
const PASS = 70;              // % để tính là hoàn thành một hoạt động
const DAY = 864e5;
const INTERVALS = [0, 1, 3, 7, 14, 30, 60]; // ngày, theo hộp Leitner 1..6
const ACTDEF = {
  learn:  {ic:"🃏", n:"Học từ mới",          d:"Thẻ ghi nhớ có phát âm"},
  vocab:  {ic:"🎯", n:"Luyện từ vựng",        d:"Trắc nghiệm, nghe, viết từ"},
  grammar:{ic:"📘", n:"Ngữ pháp",             d:"Bài giảng + bài tập"},
  listen: {ic:"🎧", n:"Nghe & viết câu",      d:"Chính tả và sắp xếp câu"},
  pron:   {ic:"👂", n:"Nghe phân biệt âm",    d:"Nghe và chọn đúng từ"},
  qr:     {ic:"🗣️", n:"Part 2: Hỏi – đáp",    d:"Nghe câu hỏi, chọn câu trả lời"},
  lis:    {ic:"📻", n:"Nghe hiểu",            d:"Nghe hội thoại, bài nói rồi trả lời"},
  read:   {ic:"📰", n:"Đọc hiểu",             d:"Đọc đoạn văn và trả lời"},
  uwrite: {ic:"✍️", n:"Viết theo chủ đề",     d:"Viết đoạn ngắn, xem bài mẫu"},
  test:   {ic:"🏁", n:"Kiểm tra tổng hợp",    d:"Trộn từ vựng, ngữ pháp, nghe, đọc"},
  write:  {ic:"✍️", n:"Luyện viết Task 2",    d:"Đếm giờ, đếm từ, tự kiểm tra"},
  speak:  {ic:"🎙️", n:"Luyện nói",            d:"Câu hỏi theo đề, ghi âm, nghe lại"}
};
const BASE_ACTS = {core:["learn","vocab","grammar","listen"], toeic:["learn","vocab","grammar","qr","read"], ielts:["learn","vocab","grammar","read"]}; // đạt các phần này là mở bài tiếp theo
const TRACK_ACTS = {core:["learn","vocab","grammar","listen","lis","read","uwrite","test"], pron:["pron"], toeic:["learn","vocab","grammar","listen","qr","lis","read","test"], ielts:["learn","vocab","grammar","listen","lis","read","test"]};
const ACTNAME = {toeic:{grammar:"Ngữ pháp (Part 5)", read:"Part 7: Đọc hiểu", lis:"Part 3–4: Hội thoại & bài nói", qr:"Part 2: Hỏi – đáp"}, ielts:{read:"Reading: True / False / Not Given", lis:"Listening: Nghe hiểu"}};
const CEFR = ["A1","A2","B1","B2","C1"];
const GLH = [90, 190, 375, 550, 750]; // số giờ học có hướng dẫn (tích lũy) để đạt mỗi cấp – theo ước tính của Cambridge English

// ---------- Dữ liệu ----------
const lines = s => s ? s.trim().split("\n").map(l => l.split("|").map(x => x.trim())) : [];
function buildUnit(l, u, i){
  const track = l.track || "core";
  const x = {...u, id: l.id + "-" + (i + 1), lv: l.id, no: l.units.slice(0, i + 1).filter(x => !x.skill).length, track,
    words: lines(u.v).map(([en, ipa, vi, ex]) => ({en, ipa: ipa === "-" ? "" : ipa, vi, ex})),
    qs: lines(u.q).map(p => ({q: p[0], c: p[1], opts: p.slice(1, 5), e: p[5] || ""})),
    qrs: lines(u.qr).map(p => ({q: p[0], c: p[1], opts: p.slice(1, 4)})),
    pairList: lines(u.pairs),
    rq: u.r ? lines(u.r.q).map(p => ({q: p[0], c: p[1], opts: p.slice(1, 5)})) : [],
    tf: u.r ? lines(u.r.tf).map(p => ({q: p[0], c: p[1], e: p[2] || ""})) : [],
    script: u.ls ? u.ls.p.trim().split("\n").map(t => { const m = t.match(/^([A-Z][A-Za-z. ]{0,18}): (.+)$/); return m ? {who: m[1], text: m[2]} : {who: "", text: t.trim()}; }) : [],
    lsq: u.ls ? lines(u.ls.q).map(p => ({q: p[0], c: p[1], opts: p.slice(1, 5)})) : []};
  x.acts = u.skill ? [u.skill] : TRACK_ACTS[track];
  return x;
}
const LEVELS = DATA.map(l => ({...l, units: l.units.map((u, i) => buildUnit(l, u, i))}));
const XTRACKS = TRACKS.map(l => ({...l, units: l.units.map((u, i) => buildUnit(l, u, i))}));
const UNITS = LEVELS.flatMap(l => l.units);
const ALLUNITS = UNITS.concat(XTRACKS.flatMap(l => l.units));
const LV_IDX = Object.fromEntries(LEVELS.map((l, i) => [l.id, i]));
const WORDS = {};
ALLUNITS.forEach(u => u.words.forEach(w => { if (!WORDS[w.en]) WORDS[w.en] = {...w, unit: u.id}; }));
const uById = id => ALLUNITS.find(x => x.id === id);
const trackOf = u => u.track === "core" ? null : XTRACKS.find(t => t.id === u.lv);
const actName = (u, k) => (ACTNAME[u.track] || {})[k] || ACTDEF[k].n;
const SPK = lines(SPEAKING).map(p => ({part: +p[0], q: p[1], a: p[2]}));

// ---------- Lưu trữ ----------
function defaults(){ return {xp:0, streak:0, lastDay:null, scores:{}, srs:{}, dayXp:{}, goal:null, drafts:{}, plan:{}, spk:{}, place:null, placeSeen:false, settings:{rate:0.9, voice:"", unlockAll:false, goal:50, apiKey:"", aiModel:"claude-opus-5-6", studyTime:"20:00"}}; }
function load(){
  try { const d = JSON.parse(localStorage.getItem(LS)); if (d) { const x = Object.assign(defaults(), d); x.settings = Object.assign(defaults().settings, d.settings || {}); return x; } } catch(e) {}
  return defaults();
}
let S = load();
let SYNC = null;               // tạo ở cuối tệp, xem sync.js
const PAD = !!window.JE_ANDROID; // đang chạy trong app Android
function save(){ try { localStorage.setItem(LS, JSON.stringify(S)); } catch(e) {} if (SYNC) SYNC.touch(); }
function saveFile(name, type, text){
  if (window.jeSaveFile) return window.jeSaveFile(name, type, text).then(ok => { if (ok) toast("Đã lưu " + name); });
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], {type})); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function dayStr(t){ const d = new Date(t); return d.getFullYear() + "-" + (d.getMonth()+1) + "-" + d.getDate(); }
function today(){ return dayStr(Date.now()); }
function streakNow(){ return (S.lastDay === today() || S.lastDay === dayStr(Date.now() - DAY)) ? S.streak : 0; }
function addXp(n){
  const t = today();
  if (S.lastDay !== t) { S.streak = (S.lastDay === dayStr(Date.now() - DAY)) ? S.streak + 1 : 1; S.lastDay = t; }
  S.xp += n; S.dayXp[t] = (S.dayXp[t] || 0) + n; save();
}
const UNSCORED = ["write", "speak", "uwrite"];
const scoredActs = u => u.acts.filter(k => !UNSCORED.includes(k));
function unitScore(id){ const u = uById(id), s = S.scores[id] || {}, a = scoredActs(u); return a.length ? Math.round(a.reduce((t, k) => t + (s[k] || 0), 0) / a.length) : (s.used ? 100 : 0); }
function unitDone(id){ const u = uById(id), s = S.scores[id] || {}, a = scoredActs(u); return a.length ? a.every(k => (s[k] || 0) >= PASS) : !!s.used; }
function unitPassed(id){ const u = uById(id), s = S.scores[id] || {}, a = BASE_ACTS[u.track]; return a && !u.skill ? a.every(k => (s[k] || 0) >= PASS) : unitDone(id); }
function unlocked(u){
  if (S.settings.unlockAll || u.track !== "core") return true;
  const i = UNITS.indexOf(u), li = LV_IDX[u.lv], pl = S.place || 0;
  if (li < pl) return true;                       // cấp thấp hơn cấp được xếp: mở để ôn
  if (li === pl && u.no === 1) return true;       // bài đầu của cấp được xếp
  if (S.scores[u.id]) return true;                // bài đã học dở (kể cả từ bản cũ) không bị khóa lại
  return i === 0 || unitPassed(UNITS[i - 1].id);
}
function setBest(id, k, pct){ S.scores[id] = S.scores[id] || {}; if ((S.scores[id][k] || 0) < pct) S.scores[id][k] = pct; save(); if (pct >= PASS || k === "learn") planAuto(g => g.act === "start" && g.id === id && g.k === k); }
function srsAdd(en){ if (!S.srs[en]) { S.srs[en] = {b:1, d: Date.now() + DAY}; save(); } }
function srsAnswer(en, ok){
  const r = S.srs[en] || {b:1, d:0};
  r.b = ok ? Math.min(r.b + 1, 6) : 1;
  r.d = Date.now() + (ok ? INTERVALS[r.b] * DAY : 10 * 60e3);
  S.srs[en] = r; save();
}
function dueWords(){ const now = Date.now(); return Object.keys(S.srs).filter(k => WORDS[k] && S.srs[k].d <= now); }

// ---------- Tiện ích ----------
const $app = document.getElementById("app");
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (arr, n, not) => shuffle(arr.filter(x => x !== not)).slice(0, n);
const norm = s => String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:"“”()\-–—]/g, " ").replace(/\s+/g, " ").trim();
// Icon loa vẽ bằng SVG (emoji 🔊 hiển thị khác nhau giữa các máy, có font vẽ loa chếch lên trời)
const SPK_ICON = `<svg class="spk" viewBox="0 0 24 24" width="1.7em" height="1.7em" aria-hidden="true"><defs><linearGradient id="spkg" x1="0" x2="1"><stop offset="0" stop-color="#f2f2f2"/><stop offset="1" stop-color="#a9a9a9"/></linearGradient></defs><path d="M3 8.6h3.6v6.8H3z" fill="#8c8c8c" stroke="#1b1b1b" stroke-width="1.1" stroke-linejoin="round"/><path d="M6.6 8.6 11.6 4.6v14.8l-5-4z" fill="url(#spkg)" stroke="#1b1b1b" stroke-width="1.1" stroke-linejoin="round"/><g fill="none" stroke-linecap="round"><path d="M14.2 9.3a3.8 3.8 0 0 1 0 5.4" stroke="#1b1b1b" stroke-width="3"/><path d="M16.8 7a7.2 7.2 0 0 1 0 10" stroke="#1b1b1b" stroke-width="3"/><path d="M14.2 9.3a3.8 3.8 0 0 1 0 5.4" stroke="#33b5f0" stroke-width="1.5"/><path d="M16.8 7a7.2 7.2 0 0 1 0 10" stroke="#33b5f0" stroke-width="1.5"/></g></svg>`;
const sayBtn = (t, label) => `<button class="say" data-act="say" data-t="${esc(t)}" title="Nghe">${label || "🔊"}</button>`;
function editDist(a, b){
  const m = a.length, n = b.length, d = Array.from({length: m + 1}, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
  return d[m][n];
}

// ---------- Phát âm (Web Speech API – dùng giọng có sẵn trên máy) ----------
let VOICES = [];
function loadVoices(){
  if (!("speechSynthesis" in window)) return;
  VOICES = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang) || v.lang === "en")
    .sort((a, b) => (b.localService - a.localService) || ((b.lang === "en-US") - (a.lang === "en-US")));
}
if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); if (VIEW.name === "settings") render(); }; }
function speak(text, slow){
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const v = VOICES.find(v => v.name === S.settings.voice) || VOICES[0];
  (Array.isArray(text) ? text : [text]).forEach(t => {
    const u = new SpeechSynthesisUtterance(t);
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-US";
    u.rate = (S.settings.rate || 0.9) * (slow ? 0.7 : 1);
    speechSynthesis.speak(u);
  });
}

// Đọc hội thoại: mỗi nhân vật một giọng (nếu máy có), nếu không thì đổi cao độ
const FEMALE = new Set("Woman Mother Mum Daughter Anna Susan Kate Mia Laura Nina Maya Sara Grace Priya Tourist Doctor Amy Maria Zoe Yuki Lena Lucia Freya Coordinator Nurse Okoro Lucy Emily Sophie Beth Mei Receptionist Seller Lindqvist Agent Officer Guide Curator Lily Clare Caller".split(" ").concat(["Dr Evans", "Ms Tan"]));
const RE_F = /zira|jenny|aria|samantha|hazel|susan|libby|sonia|michelle|ava|emma|female/i, RE_M = /david|mark|guy|ryan|george|andrew|brian|christopher|daniel|alex|\bmale/i;
function speakScript(script, slow){
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const who = [...new Set(script.map(l => l.who).filter(Boolean))], cur = VOICES.find(v => v.name === S.settings.voice) || VOICES[0];
  const cast = {}; let used = [];
  who.forEach(n => {
    const f = FEMALE.has(n), re = f ? RE_F : RE_M, same = used.filter(x => x === f).length; used.push(f);
    const v = VOICES.filter(v => v.localService || (cur && !cur.localService)).find(v => re.test(v.name));
    cast[n] = {v: v || cur, pitch: v ? (same ? 1.25 : 1) : (f ? 1.25 : 0.85) + (same ? 0.2 : 0)};
  });
  script.forEach(l => {
    const c = cast[l.who] || {v: cur, pitch: 1};
    (l.text.match(/[^.!?]+[.!?]+["']?\s*|[^.!?]+$/g) || [l.text]).forEach(t => { // tách câu ngắn: tránh trình duyệt ngắt giữa chừng
      const u = new SpeechSynthesisUtterance(t.trim()); if (!t.trim()) return;
      if (c.v) { u.voice = c.v; u.lang = c.v.lang; } else u.lang = "en-US";
      u.pitch = c.pitch; u.rate = (S.settings.rate || 0.9) * (slow ? 0.7 : 1);
      speechSynthesis.speak(u);
    });
  });
}

// ---------- Điều hướng ----------
let VIEW = {name:"today"};
function go(v){ if ("speechSynthesis" in window) speechSynthesis.cancel(); recStop(true); if (typeof SPR !== "undefined" && SPR && v.name !== "spk") spkStopRec(true); if (typeof DR !== "undefined" && DR && !(v.name === "unit" && v.id === DR.u.id)) DR = null; VIEW = v; render(); window.scrollTo(0, 0); }
function header(){
  const due = dueWords().length;
  return `<header class="top"><h1 data-act="home">${LOGO}J<span>English</span></h1>
  <span class="stat" title="Chuỗi ngày học">🔥 ${streakNow()}</span>
  <span class="stat" title="Điểm kinh nghiệm hôm nay / mục tiêu">⭐ ${S.dayXp[today()] || 0}/${S.settings.goal} XP</span>
  <span class="stat" title="Số từ đã học">📚 ${Object.keys(S.srs).length}</span>
  <button class="ghost small" data-act="review">Ôn tập${due ? " (" + due + ")" : ""}</button>
  <button class="ghost small" data-act="settings" title="Cài đặt">⚙️</button></header>`;
}
function render(){
  const f = {today: vToday, calendar: vCalendar, day: vDay, stats: vStats, speakhub: vSpeakHub, role: vRole, chat: vChat, claude: vClaude, spk: vSpk, spkpath: vSpkPath, home: vHome, unit: vUnit, learn: vLearn, grammar: vGrammar, quiz: vQuiz, result: vResult, settings: vSettings, review: vReviewStart, welcome: vWelcome, place: vPlace, placeResult: vPlaceResult, goal: vGoal, write: vWrite, uwrite: vUWrite, speak: vSpeak}[VIEW.name] || vHome;
  $app.innerHTML = shell(f()).replaceAll("🔊", SPK_ICON);
  const inp = $app.querySelector("input[autofocus]"); if (inp) inp.focus();
}

// ---------- Mục tiêu dài hạn ----------
const GOAL_OPTS = {
  general: ["Giao tiếp / tổng quát", [["A2","A2 – Giao tiếp cơ bản"],["B1","B1 – Tự tin trong tình huống hằng ngày"],["B2","B2 – Làm việc bằng tiếng Anh"],["C1","C1 – Thành thạo"]], "B2"],
  ielts:   ["IELTS", [["5.0","Band 5.0"],["5.5","Band 5.5"],["6.0","Band 6.0"],["6.5","Band 6.5"],["7.0","Band 7.0"],["7.5","Band 7.5"],["8.0","Band 8.0+"]], "6.5"],
  toeic:   ["TOEIC Listening & Reading", [["450","450"],["550","550"],["650","650"],["785","785"],["850","850"],["945","945+"]], "650"]
};
let GOALDRAFT = null;
function goalCefr(g){
  if (g.type === "general") return CEFR.indexOf(g.target);
  if (g.type === "ielts") { const b = +g.target; return b >= 7 ? 4 : b >= 5.5 ? 3 : 2; }        // IELTS ↔ CEFR: 4.0–5.0 B1, 5.5–6.5 B2, 7.0–8.0 C1
  const t = +g.target; return t >= 945 ? 4 : t >= 785 ? 3 : t >= 550 ? 2 : 1;                 // ETS: A2 225, B1 550, B2 785, C1 945
}
function curCefr(){ // cấp đã đạt (-1 = chưa đạt A1)
  let c = (S.place || 0) - 1;
  LEVELS.forEach((l, i) => { if (l.units.every(u => unitPassed(u.id))) c = Math.max(c, i); });
  return c;
}
function vGoal(){
  if (!GOALDRAFT) GOALDRAFT = Object.assign({type:"ielts", target:"6.5", mins:30}, S.goal || {});
  const g = GOALDRAFT, o = GOAL_OPTS[g.type];
  return `<button class="back" data-act="home">← Trang chủ</button><div class="card"><h2 style="margin-top:0">🎯 Mục tiêu dài hạn</h2>
  <p class="muted">Chọn mục tiêu, app sẽ dựng lộ trình và ước tính thời gian cần học.</p>
  <div class="row" style="justify-content:flex-start">${Object.keys(GOAL_OPTS).map(k => `<button class="${k === g.type ? "" : "ghost"}" data-act="goal-type" data-v="${k}">${GOAL_OPTS[k][0]}</button>`).join("")}</div>
  <label class="set">Mục tiêu<select id="g-target">${o[1].map(([v, n]) => `<option value="${v}" ${v === g.target ? "selected" : ""}>${n}</option>`).join("")}</select></label>
  <label class="set">Thời gian học mỗi ngày<select id="g-mins">${[15,30,45,60,90,120].map(m => `<option value="${m}" ${m === g.mins ? "selected" : ""}>${m} phút</option>`).join("")}</select></label>
  <div class="row"><button data-act="goal-save">Lưu mục tiêu</button></div></div>`;
}
function saveGoal(){
  const t = document.getElementById("g-target"), m = document.getElementById("g-mins");
  planChange(() => { S.goal = {type: GOALDRAFT.type, target: t ? t.value : GOALDRAFT.target, mins: m ? +m.value : GOALDRAFT.mins}; });
  GOALDRAFT = null; save(); go({name:"home"});
}
function pctDone(units){ return units.length ? Math.round(units.filter(u => unitDone(u.id)).length / units.length * 100) : 0; }
function roadmap(){
  const g = S.goal;
  if (!g) return `<div class="card review-banner"><div><b>🎯 Bạn học tiếng Anh để làm gì?</b><br><span class="muted">Đặt mục tiêu (IELTS, TOEIC hoặc giao tiếp) để có lộ trình và thời gian ước tính.</span></div><button data-act="goal-edit">Đặt mục tiêu</button></div>`;
  const t = goalCefr(g), c = curCefr(), name = g.type === "general" ? "Trình độ " + g.target : (g.type === "ielts" ? "IELTS " + g.target : "TOEIC " + g.target);
  const hours = Math.max(0, GLH[t] - (c >= 0 ? GLH[c] : 0)), months = Math.ceil(hours / (g.mins / 60 * 30));
  const core = UNITS.filter(u => LV_IDX[u.lv] <= t);
  const steps = [[`Nền tảng A1 → ${CEFR[t]} (lộ trình chính)`, pctDone(core), "core"], ["Phát âm cho người Việt", pctDone(XTRACKS[0].units), "PRON"]];
  if (g.type === "toeic") steps.push(["Luyện thi TOEIC (Part 2, 3, 4, 5, 7)", pctDone(XTRACKS[1].units), "TOEIC"]);
  if (g.type === "ielts") steps.push(["Luyện thi IELTS (4 kỹ năng)", pctDone(XTRACKS[2].units), "IELTS"]);
  let h = `<div class="card"><div class="review-banner"><div><b>🎯 Mục tiêu: ${esc(name)}</b> <span class="muted">(≈ ${CEFR[t]})</span><br>
  <span class="muted">Hiện tại: ${c >= 0 ? CEFR[c] : "mới bắt đầu"} · ${hours ? `còn khoảng <b>${hours} giờ</b> học ≈ <b>${months} tháng</b> với ${g.mins} phút/ngày` : "bạn đã đạt trình độ nền tảng cho mục tiêu này 🎉"}</span></div>
  <button class="ghost small" data-act="goal-edit">Sửa</button></div>`;
  steps.forEach(([n, p, tab], i) => { h += `<div style="margin-top:8px;cursor:pointer" data-act="tab" data-id="${tab}"><small>${i + 1}. ${esc(n)} – ${p}%</small><div class="bar"><i style="width:${p}%"></i></div></div>`; });
  h += `<details style="margin-top:10px"><summary><small>${steps.length + 1}. Luyện đề thật & tài liệu nên dùng thêm (cần mạng)</small></summary><ul>${RESOURCES.map(([n, u]) => `<li>${esc(n)}: <code>${esc(u)}</code></li>`).join("")}</ul>
  <small class="muted">Thời gian ước tính dựa trên số giờ học có hướng dẫn của Cambridge English (A2 ~200h, B1 ~375h, B2 ~550h, C1 ~750h, tính từ đầu). Quy đổi IELTS ↔ CEFR theo IELTS; TOEIC ↔ CEFR theo bảng của ETS. Mỗi người mỗi khác, nên coi đây là mốc tham khảo.${t >= 4 && g.type === "ielts" && +g.target >= 8 ? " Band 8.0+ cần trình độ trên C1: hãy bổ sung đọc báo, sách học thuật bằng tiếng Anh." : ""}</small></details></div>`;
  return h;
}

// ---------- Trang chủ ----------
const TABS = [["core","📚 Lộ trình A1–C1"],["PRON","👂 Phát âm"],["TOEIC","💼 TOEIC"],["IELTS","🎓 IELTS"]];
function unitCard(u, color){
  const ok = unlocked(u), sc = unitScore(u.id);
  const sub = u.g ? u.g.t : u.skill ? "Hướng dẫn + luyện tập" : u.pairList.length ? u.pairList.slice(0, 3).map(p => p.join("/")).join(", ") : "";
  return `<button class="unit${ok ? "" : " locked"}" ${ok ? `data-act="unit" data-id="${u.id}"` : `title="Hoàn thành bài trước để mở khóa"`}>
    <small>${u.skill ? "Kỹ năng" : "Bài " + u.no} ${unitDone(u.id) ? "✅" : ok ? "" : "🔒"}</small><b>${esc(u.t)}</b><small>${esc(sub)}</small>
    <div class="bar"><i style="width:${sc}%;background:${color}"></i></div></button>`;
}
function vHome(){
  const due = dueWords().length, tab = S.settings.tab || "core";
  let h = "";
  if (!("speechSynthesis" in window)) h += `<div class="warn">Trình duyệt này không hỗ trợ phát âm. Hãy mở bằng Chrome, Edge hoặc Safari.</div>`;
  h += roadmap();
  const next = UNITS.find(u => LV_IDX[u.lv] >= (S.place || 0) && unlocked(u) && !unitDone(u.id)) || UNITS.find(u => unlocked(u) && !unitDone(u.id));
  h += `<div class="card review-banner"><div><b>${next ? "Học tiếp: " + esc(next.lv + " · Bài " + next.no + " – " + next.t) : "🎉 Bạn đã hoàn thành toàn bộ lộ trình chính!"}</b><br>
    <span class="muted">${due ? due + " từ đang chờ ôn tập" : "Không có từ nào cần ôn lúc này"} · Tổng ${S.xp} XP</span></div>
    <div class="row" style="margin:0">${due ? `<button class="ghost" data-act="review">Ôn ${due} từ</button>` : ""}${next ? `<button data-act="unit" data-id="${next.id}">Học ngay</button>` : ""}</div></div>`;
  h += `<div class="tabs">${TABS.map(([id, n]) => `<button class="${id === tab ? "on" : ""}" data-act="tab" data-id="${id}">${n}</button>`).join("")}</div>`;
  if (tab === "core") {
    LEVELS.forEach(l => {
      const done = l.units.filter(u => unitDone(u.id)).length;
      h += `<div class="level"><span class="badge" style="background:${l.color}">${l.id}</span><h2>${esc(l.name)}</h2><span class="muted">${done}/${l.units.length} bài</span></div><div class="units">`;
      l.units.forEach(u => { h += unitCard(u, l.color); });
      h += `</div>`;
    });
  } else {
    const t = XTRACKS.find(x => x.id === tab);
    h += `<div class="level"><span class="badge" style="background:${t.color}">${t.id}</span><h2>${esc(t.name)}</h2></div><p class="muted">${esc(t.intro)}</p><div class="units">`;
    t.units.forEach(u => { h += unitCard(u, t.color); });
    h += `</div>`;
  }
  return h;
}

// ---------- Trang bài học ----------
function vUnit(){
  const u = uById(VIEW.id), s = S.scores[u.id] || {}, tr = trackOf(u);
  let h = `<button class="back" data-act="home">← Trang chủ</button>
  <div class="card"><span class="muted">${tr ? esc(tr.name) : u.lv} · ${u.skill ? "Kỹ năng" : "Bài " + u.no}</span><h2 style="margin:2px 0">${esc(u.t)}</h2>
  ${u.g ? `<span class="muted">Ngữ pháp: ${esc(u.g.t)}${u.track === "core" ? ` · Đạt ≥ ${PASS}% ở 4 phần đầu để mở bài tiếp theo` : ""}</span>` : ""}
  <div class="bar"><i style="width:${unitScore(u.id)}%"></i></div></div>`;
  if (u.note) h += `<div class="card">${u.note}</div>`;
  if (u.pairList.length) h += `<div class="card"><h3 style="margin-top:0">Cặp từ luyện nghe</h3><div class="row" style="justify-content:flex-start">${u.pairList.map(p => `<span class="stat">${sayBtn(p[0], esc(p[0]))} / ${sayBtn(p[1], esc(p[1]))}</span>`).join("")}</div></div>`;
  h += `<div class="acts">`;
  u.acts.forEach(k => {
    const a = ACTDEF[k], v = s[k] || 0, scored = !UNSCORED.includes(k);
    h += `<button class="act" data-act="start" data-k="${k}" data-id="${u.id}"><span class="ic">${a.ic}</span><b>${esc(actName(u, k))}</b>
      <small class="muted">${a.d}</small>${scored ? `<div class="bar"><i style="width:${v}%;${v >= PASS ? "background:var(--ok)" : ""}"></i></div><small>${v >= PASS ? "✅ Đạt · cao nhất " + v + "%" : s[finKey(k)] ? "✅ Đã học xong" + ` · ${v}%, chưa đạt ${PASS}%` : v ? "Cao nhất: " + v + "%" : k === "learn" && s.cards ? "Đã xong thẻ, còn dò từ" : "Chưa làm"}</small>` : `<small>${(k === "uwrite" ? s.uwrite : s.used) || s[finKey(k)] ? "✅ Đã luyện" : ""}</small>`}</button>`;
  });
  h += `</div>`;
  if (!DR) { const rt = PLANREF ? planDay(planDate(PLANREF.d)) : planDay(planDate(today())), x = rt && rt.tasks.find((t, k) => t.go && t.go.act === "unit" && t.go.id === u.id && (!PLANREF || PLANREF.k === k));
    if (x) h += `<div class="card center"><b>${esc(x.t)}</b><div class="muted">${esc(x.sub)}</div><div class="row">${finBtn({kind:"unit", id: u.id})}</div></div>`; }
  if (u.words.length && DR && DR.u.id === u.id) h += `<div class="card" id="vocab">${drBody()}</div>`;
  else if (u.words.length) {
    h += `<div class="card" id="vocab"><h3 style="margin-top:0">Từ vựng của bài</h3><table class="words">`;
    u.words.forEach(w => { h += `<tr><td>${sayBtn(w.en)} <b>${esc(w.en)}</b><br><small class="muted">${esc(w.ipa)}</small></td><td>${esc(w.vi)}<br><small class="muted">${esc(w.ex)}</small></td></tr>`; });
    h += `</table><div class="row"><button data-act="drill" data-id="${u.id}">✍️ Dò từ ngay tại bảng (Việt → Anh, rồi Anh → Việt)</button></div></div>`;
  }
  return h;
}

// ---------- Thẻ ghi nhớ ----------
let FC = null;
const learned = id => ((S.scores[id] || {}).learn || 0) >= PASS;
function startLearn(u, fresh){
  if (!fresh && (S.scores[u.id] || {}).cards && !learned(u.id)) return startDrill(u, true, ""); // đã xong thẻ từ lần trước: dò từ tiếp, không bắt học lại
  FC = {u, queue: shuffle(u.words.map((_, i) => i)), known: 0, flipped: false, total: u.words.length, again: new Set()}; go({name:"learn"}); speakCard();
}
function speakCard(){ if (FC && FC.queue.length) speak(FC.u.words[FC.queue[0]].en); }
function vLearn(){
  const w = FC.u.words[FC.queue[0]];
  const pct = Math.round(FC.known / FC.total * 100);
  return `<button class="back" data-act="unit" data-id="${FC.u.id}">← Thoát</button>
  <div class="qtop"><div class="bar"><i style="width:${pct}%"></i></div><span class="muted">${FC.known}/${FC.total}</span></div>
  <div class="card flash" data-act="flip">
    <div class="en">${esc(w.en)}</div><div class="ipa">${esc(w.ipa)}</div>
    ${FC.flipped ? `<div class="vi">${esc(w.vi)}</div><div class="ex">${esc(w.ex)}</div>` : `<p class="muted">Nhấn vào thẻ (hoặc phím Space) để xem nghĩa</p>`}
  </div>
  <div class="row">${sayBtn(w.en, "🔊 Từ")}${sayBtn(w.ex, "🔊 Câu ví dụ")}</div>
  ${FC.flipped ? `<div class="row"><button class="ghost" data-act="fc" data-v="0">😕 Chưa nhớ (1)</button><button data-act="fc" data-v="1">😊 Đã nhớ (2)</button></div>` : ""}`;
}
function fcAnswer(ok){
  const i = FC.queue.shift(), w = FC.u.words[i];
  if (ok) { FC.known++; srsAdd(w.en); addXp(FC.again.has(i) ? 2 : 5); }
  else { FC.again.add(i); FC.queue.splice(Math.min(3, FC.queue.length), 0, i); }
  FC.flipped = false;
  if (!FC.queue.length) {
    // Học thẻ xong → bắt buộc dò từ 2 chiều rồi mới hoàn thành phần Học từ mới
    S.scores[FC.u.id] = S.scores[FC.u.id] || {}; S.scores[FC.u.id].cards = 1; save();
    const u = FC.u, msg = FC.again.size ? FC.again.size + " từ cần xem lại nhiều lần – chúng sẽ xuất hiện trong phần Ôn tập." : "";
    FC = null; startDrill(u, true, msg); return;
  }
  render(); speakCard();
}

// ---------- Ngữ pháp ----------
function vGrammar(){
  const u = uById(VIEW.id);
  return `<button class="back" data-act="unit" data-id="${u.id}">← Quay lại bài</button>
  <div class="card"><span class="muted">${u.lv} · Ngữ pháp</span><h2 style="margin:2px 0 8px">${esc(u.g.t)}</h2>${u.g.h}</div>
  <div class="center"><button data-act="gquiz" data-id="${u.id}">Làm bài tập (${u.qs.length} câu) →</button></div>`;
}

// ---------- Bộ câu hỏi ----------
let Q = null;
function mcFromWord(w, pool, kind){
  const others = pool.filter(x => x.en !== w.en);
  if (kind === "en2vi") return {t:"mc", say: w.en, prompt: w.en, sub:"Nghĩa của từ này là gì?", answer: w.vi, options: shuffle([w.vi, ...pick(others, 3).map(x => x.vi)]), word: w.en, explain: w.ex};
  if (kind === "vi2en") return {t:"mc", prompt: w.vi, sub:"Chọn từ tiếng Anh đúng", answer: w.en, options: shuffle([w.en, ...pick(others, 3).map(x => x.en)]), word: w.en, explain: w.ex, sayAfter: w.en};
  if (kind === "listen") return {t:"mc", listen: w.en, prompt:"🎧", sub:"Nghe và chọn từ bạn nghe được", answer: w.en, options: shuffle([w.en, ...pick(others, 3).map(x => x.en)]), word: w.en, explain: w.vi + " – " + w.ex};
  return {t:"type", prompt: w.vi, sub:"Gõ từ tiếng Anh", answer: w.en, word: w.en, hint: w.en[0] + "…", explain: w.ex, sayAfter: w.en};
}
function buildVocab(u){
  const kinds = ["en2vi","vi2en","listen","type"];
  const ws = shuffle(u.words);
  return ws.slice(0, 12).map((w, i) => mcFromWord(w, u.words, kinds[i % 4]));
}
function buildGrammar(u){
  return shuffle(u.qs).map(q => ({t:"mc", prompt: q.q, sub:"Chọn đáp án đúng", answer: q.c, options: shuffle(q.opts), explain: q.e, sayAfter: q.q.replace("___", q.c)}));
}
function buildListen(u){
  return shuffle(u.words).slice(0, 6).map((w, i) => i % 2 === 0
    ? {t:"dict", sentence: w.ex, explain: w.vi ? `Từ khóa: ${w.en} – ${w.vi}` : ""}
    : {t:"scramble", sentence: w.ex, tokens: scrambleTokens(w.ex), picked: [], explain: `Từ khóa: ${w.en} – ${w.vi}`});
}
function buildQR(u){
  return shuffle(u.qrs).map(x => {
    const opts = shuffle(x.opts), L = ["A","B","C"];
    return {t:"mc", prompt:"🎧", sub:"Nghe câu hỏi và 3 câu trả lời (A, B, C), chọn câu phù hợp nhất", answer: x.c, options: opts, labels: L,
      listenSeq: [x.q, ...opts.map((o, k) => L[k] + ". " + o)], transcript: x.q, explain: "Câu hỏi: " + x.q};
  });
}
function buildRead(u){
  return u.tf.map(x => ({t:"mc", passage: u.r.p, prompt: x.q, sub:"Nhận định này TRUE (đúng), FALSE (sai) hay NOT GIVEN (không có thông tin)?", answer: x.c, options:["TRUE","FALSE","NOT GIVEN"], explain: x.e}))
    .concat(u.rq.map(x => ({t:"mc", passage: u.r.p, prompt: x.q, sub:"Đọc đoạn văn và chọn đáp án đúng", answer: x.c, options: shuffle(x.opts)})));
}
function buildLis(u){
  return u.lsq.map((x, i) => ({t:"mc", script: u.script, autoplay: i === 0, prompt: x.q, sub:"Nghe rồi chọn đáp án đúng", answer: x.c, options: shuffle(x.opts)}));
}
function buildTest(u){ // kiểm tra tổng hợp cuối bài, khoảng 20 câu
  const lis = buildLis(u).slice(0, 3);
  return [...buildVocab(u).slice(0, 6), ...buildGrammar(u).slice(0, 5), ...(u.qrs.length ? buildQR(u).slice(0, 3) : []), ...buildListen(u).slice(0, 2), ...lis, ...buildRead(u).slice(0, 4)];
}
const BUILD = {vocab: buildVocab, grammar: buildGrammar, listen: buildListen, qr: buildQR, read: buildRead, lis: buildLis, test: buildTest, pron: u => buildPron(u)};
function buildPron(u){
  const items = [];
  u.pairList.forEach(pr => { items.push(pr[0]); items.push(pr[1]); });
  return shuffle(items).slice(0, 12).map(w => { const pr = u.pairList.find(p => p.includes(w));
    return {t:"mc", listen: w, prompt:"🎧", sub:"Bạn nghe thấy từ nào?", answer: w, options: pr.slice(), explain:"Cặp từ: " + pr.join(" / "), sayAfter: w}; });
}
function scrambleTokens(s){
  const t = s.split(" ").map((w, i) => ({w, i}));
  let sh = shuffle(t), tries = 0;
  while (t.length > 1 && sh.every((x, i) => x.i === i) && tries++ < 10) sh = shuffle(t);
  return sh;
}
function startQuiz(kind, u, items){
  Q = {kind, u, items, i: 0, correct: 0, done: false};
  go({name:"quiz"}); autoSpeak();
}
function autoSpeak(){
  const it = Q && Q.items[Q.i]; if (!it) return;
  if (it.script) { if (it.autoplay) setTimeout(() => speakScript(it.script), 250); }
  else if (it.listenSeq) setTimeout(() => speak(it.listenSeq), 250);
  else if (it.listen) setTimeout(() => speak(it.listen), 250);
  else if (it.say) setTimeout(() => speak(it.say), 250);
  else if (it.t === "dict" || it.t === "scramble") setTimeout(() => speak(it.sentence), 250);
}
function vQuiz(){
  const it = Q.items[Q.i], n = Q.items.length;
  const backAct = Q.kind === "review" ? `data-act="home"` : `data-act="unit" data-id="${Q.u.id}"`;
  let h = `<button class="back" ${backAct}>← Thoát</button>
  <div class="qtop"><div class="bar"><i style="width:${Math.round(Q.i / n * 100)}%"></i></div><span class="muted">${Q.i + 1}/${n}</span></div><div class="card">`;
  h += `<div class="muted center">${esc(it.sub || (it.t === "dict" ? "Nghe và gõ lại cả câu" : "Nghe rồi sắp xếp các từ thành câu đúng"))}</div>`;
  if (it.t === "mc") {
    if (it.passage) h += `<div class="passage">${esc(it.passage)}</div>`;
    if (it.script) h += `<div class="row"><button class="say" data-act="replay">🔊 ${it.autoplay ? "Nghe lại" : "Nghe đoạn này"}</button><button class="say" data-act="replay" data-slow="1">🐢 Chậm</button><button class="say" data-act="stop">⏹ Dừng</button><button class="say" data-act="showT">${it.showT ? "Ẩn" : "Xem"} lời thoại</button></div>
      ${it.showT ? `<div class="passage">${it.script.map(l => (l.who ? `<b>${esc(l.who)}:</b> ` : "") + esc(l.text)).join("\n")}</div>` : ""}`;
    const showText = !it.labels || it.done || it.showT;
    h += (it.listen || it.listenSeq) ? `<div class="row"><button class="say" data-act="replay">🔊 Nghe lại</button><button class="say" data-act="replay" data-slow="1">🐢 Chậm</button>${it.labels && !it.done ? `<button class="say" data-act="showT">${it.showT ? "Ẩn" : "Xem"} lời thoại</button>` : ""}</div>${it.transcript && showText ? `<p class="center"><b>${esc(it.transcript)}</b></p>` : ""}`
                   : `<div class="prompt ${it.prompt.length < 25 ? "big" : ""}">${esc(it.prompt).replace("___", "<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>")} ${it.say ? sayBtn(it.say) : ""}</div>`;
    h += `<div class="opts">` + it.options.map((o, k) => {
      let cls = "";
      if (it.done) { if (o === it.answer) cls = " ok"; else if (o === it.chosen) cls = " bad"; }
      return `<button class="opt${cls}" data-act="mc" data-k="${k}" ${it.done ? "disabled" : ""}><kbd>${k + 1}</kbd>${it.labels ? "<b>" + it.labels[k] + "</b>" + (showText ? ". " + esc(o) : "") : esc(o)}</button>`;
    }).join("") + `</div>`;
  } else if (it.t === "type") {
    h += `<div class="prompt big">${esc(it.prompt)}</div>
      <input type="text" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gợi ý: ${esc(it.hint)}" ${it.done ? "disabled" : "autofocus"} value="${esc(it.typed || "")}">
      ${it.done ? "" : `<div class="row"><button data-act="check">Kiểm tra (Enter)</button></div>`}`;
  } else if (it.t === "dict") {
    h += `<div class="row">${sayBtn(it.sentence, "🔊 Nghe lại")}<button class="say" data-act="sayslow" data-t="${esc(it.sentence)}">🐢 Chậm</button></div><br>
      <input type="text" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ câu bạn nghe được…" ${it.done ? "disabled" : "autofocus"} value="${esc(it.typed || "")}">
      ${it.done ? "" : `<div class="row"><button data-act="check">Kiểm tra (Enter)</button></div>`}`;
  } else if (it.t === "scramble") {
    h += `<div class="row">${sayBtn(it.sentence, "🔊 Nghe lại")}<button class="say" data-act="sayslow" data-t="${esc(it.sentence)}">🐢 Chậm</button></div><br>
      <div class="tokens">${it.picked.map((ti, k) => `<button class="tok" data-act="unpick" data-k="${k}" ${it.done ? "disabled" : ""}>${esc(it.tokens[ti].w)}</button>`).join("") || `<span class="muted">Nhấn vào các từ bên dưới theo đúng thứ tự</span>`}</div>
      <div class="tokens" style="border-style:solid">${it.tokens.map((t, k) => `<button class="tok${it.picked.includes(k) ? " used" : ""}" data-act="pickt" data-k="${k}" ${it.done ? "disabled" : ""}>${esc(t.w)}</button>`).join("")}</div>
      ${it.done ? "" : `<div class="row"><button class="ghost" data-act="clear">Xóa</button><button data-act="check" ${it.picked.length === it.tokens.length ? "" : "disabled"}>Kiểm tra</button></div>`}`;
  }
  if (it.done) {
    let detail = "";
    if (!it.ok) {
      if (it.t === "mc" || it.t === "type") detail = `Đáp án đúng: <b>${esc(it.answer)}</b>`;
      else detail = `Câu đúng: <b>${esc(it.sentence)}</b>${it.t === "dict" && it.acc != null ? ` <span class="muted">(bạn đúng ${it.acc}%)</span>` : ""}`;
    } else if (it.t === "dict" && it.acc < 100) detail = `Câu chuẩn: <b>${esc(it.sentence)}</b> <span class="muted">(đúng ${it.acc}%)</span>`;
    h += `<div class="fb ${it.ok ? "ok" : "bad"}"><b>${it.ok ? "✅ Chính xác!" : "❌ Chưa đúng"}</b> ${detail}
      ${it.explain ? `<div class="muted" style="margin-top:4px">💡 ${esc(it.explain)}</div>` : ""}
      ${it.sayAfter ? `<div style="margin-top:6px">${sayBtn(it.sayAfter, "🔊 Nghe câu")}</div>` : ""}</div>
      <div class="row"><button data-act="next">${Q.i + 1 < n ? "Tiếp tục (Enter) →" : "Xem kết quả →"}</button></div>`;
  }
  return h + `</div>`;
}
function grade(it, ok){
  it.done = true; it.ok = ok;
  if (ok) { Q.correct++; addXp(10); }
  if (it.word) { if (Q.kind === "review") srsAnswer(it.word, ok); else if (ok) srsAdd(it.word); }
  render();
  if (ok && it.sayAfter && it.t !== "mc") speak(it.sayAfter);
}
function check(){
  const it = Q.items[Q.i]; if (it.done) return;
  if (it.t === "type") {
    const el = document.getElementById("ans"); it.typed = el ? el.value : "";
    if (!it.typed.trim()) return;
    grade(it, norm(it.typed) === norm(it.answer));
  } else if (it.t === "dict") {
    const el = document.getElementById("ans"); it.typed = el ? el.value : "";
    if (!it.typed.trim()) return;
    const a = norm(it.sentence).split(" "), b = norm(it.typed).split(" ");
    it.acc = Math.max(0, Math.round((1 - editDist(a, b) / a.length) * 100));
    grade(it, it.acc >= 80);
  } else if (it.t === "scramble") {
    grade(it, it.picked.map(k => it.tokens[k].w).join(" ") === it.sentence);
  }
}
function next(){
  if (Q.i + 1 < Q.items.length) { Q.i++; render(); autoSpeak(); return; }
  const pct = Math.round(Q.correct / Q.items.length * 100);
  const names = {vocab:"Luyện từ vựng", grammar:"Ngữ pháp", listen:"Nghe & viết câu", review:"Ôn tập", pron:"Nghe phân biệt âm", qr:"Part 2: Hỏi – đáp", read:"Đọc hiểu", lis:"Nghe hiểu", test:"Kiểm tra tổng hợp"};
  if (Q.kind !== "review") setBest(Q.u.id, Q.kind, pct);
  else { addXp(5); planAuto(g => g.act === "review"); }
  VIEW = {name:"result", pct, title: names[Q.kind], msg: `Đúng ${Q.correct}/${Q.items.length} câu.` + (Q.kind !== "review" && pct < PASS ? ` Chưa đạt mức ${PASS}%: bạn có thể làm lại để nâng điểm, hoặc bấm Hoàn thành để ghi nhận đã học.` : ""), back: Q.u ? Q.u.id : null, redo: Q.kind};
  Q = null; render();
}
function vResult(){
  const v = VIEW, emoji = v.pct >= 90 ? "🏆" : v.pct >= PASS ? "🎉" : "💪";
  let extra = "";
  if (v.back && (unitDone(v.back) || unitPassed(v.back))) {
    const bu = uById(v.back), list = bu.track === "core" ? UNITS : trackOf(bu).units, i = list.indexOf(bu), nx = list[i + 1];
    extra = `<p><b>${unitDone(v.back) ? "Bạn đã hoàn thành bài này!" : "Bạn đã qua các phần chính. Làm nốt phần nghe hiểu, đọc và kiểm tra để hoàn thành bài."}</b>${nx && bu.track === "core" ? " Bài tiếp theo đã được mở khóa." : ""}</p>${nx ? `<button data-act="unit" data-id="${nx.id}">Sang bài tiếp: ${esc(nx.t)} →</button>` : ""}`;
  }
  return `<div class="card result"><div style="font-size:3em">${emoji}</div><h2>${esc(v.title)}</h2><div class="score">${v.pct}%</div><p>${esc(v.msg)}</p>${extra}
  <div class="row"><button class="ghost" data-act="redo">Làm lại</button>${v.back && PLANREF ? `<button class="ghost" data-act="unit" data-id="${v.back}">Về bài học</button>` : ""}${v.back ? finBtn({kind:"act", id: v.back, k: v.redo}, v.redo === "learn" ? (PLANREF ? "Về lịch học →" : "Về bài học →") : "") : finBtn({kind:"review"})}</div></div>`;
}

// ---------- Ôn tập (lặp lại ngắt quãng) ----------
function vReviewStart(){
  const learned = Object.keys(S.srs).length, mastered = Object.values(S.srs).filter(r => r.b >= 4).length;
  return `<button class="back" data-act="home">← Trang chủ</button><div class="card center">
  <h2>Ôn tập thông minh</h2><p class="muted">Từ bạn nhớ tốt sẽ được hỏi thưa dần (1 → 3 → 7 → 14 → 30 ngày). Từ trả lời sai sẽ quay lại sớm.</p>
  <p>📚 Đã học: <b>${learned}</b> từ · 🧠 Nhớ lâu: <b>${mastered}</b> từ · ⏰ Đến hạn: <b>${dueWords().length}</b> từ</p>
  ${dueWords().length ? `<button data-act="review-go">Bắt đầu ôn</button>` : learned ? `<p>Chưa có từ nào đến hạn. Quay lại sau nhé!</p><button class="ghost" data-act="review-go" data-all="1">Ôn trước 10 từ bất kỳ</button>` : `<p>Hãy học từ mới trong các bài trước.</p>`}
  ${dueWords().length ? "" : `<div class="row">${finBtn({kind:"review"}, "✅ Hoàn thành ôn tập hôm nay")}</div>`}</div>`;
}
function startReview(all){
  let keys = all ? shuffle(Object.keys(S.srs).filter(k => WORDS[k])).slice(0, 10) : shuffle(dueWords()).slice(0, 20);
  if (!keys.length) return;
  const pool = Object.values(WORDS);
  const kinds = ["en2vi","vi2en","listen","type"];
  const items = keys.map((k, i) => { const w = WORDS[k]; const u = uById(w.unit); return mcFromWord(w, u.words.length >= 4 ? u.words : pool, kinds[(i + (S.srs[k].b || 1)) % 4]); });
  startQuiz("review", null, items);
}

// ---------- Cài đặt ----------
function vSettings(){
  const st = S.settings;
  const opts = VOICES.map(v => `<option value="${esc(v.name)}" ${v.name === st.voice ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})${v.localService ? "" : " – cần mạng"}</option>`).join("");
  return `<button class="back" data-act="home">← Trang chủ</button>${accountCard()}<div class="card"><h2 style="margin-top:0">Cài đặt</h2>
  <label class="set">Giọng đọc<select id="voice">${opts || `<option>Không tìm thấy giọng tiếng Anh trên máy</option>`}</select>
  <small class="muted">Chọn giọng không có chữ "cần mạng" để dùng hoàn toàn offline.</small></label>
  <label class="set">Tốc độ đọc: <b id="rv">${st.rate}</b><input type="range" id="rate" min="0.5" max="1.3" step="0.1" value="${st.rate}"></label>
  <div class="row" style="justify-content:flex-start">${sayBtn("Hello! This is how I sound.", "🔊 Thử giọng")}</div>
  <label class="set">Mục tiêu XP mỗi ngày<select id="goal">${[20,50,100,200].map(g => `<option ${g === st.goal ? "selected" : ""}>${g}</option>`).join("")}</select></label>
  <label class="set">Cấp độ hiện tại: <b>${LEVELS[S.place || 0].id} – ${esc(LEVELS[S.place || 0].name)}</b>${S.place == null ? " (chưa làm bài kiểm tra xếp lớp)" : ""}
  <br><button class="ghost small" data-act="place-start" style="margin-top:6px">📝 Làm bài kiểm tra xếp lớp</button></label>
  <label class="set"><input type="checkbox" id="unlock" ${st.unlockAll ? "checked" : ""}> Mở khóa tất cả bài (học tự do, không cần theo thứ tự)</label>
  <label class="set">Giao diện<select id="theme"><option value="" ${!st.theme ? "selected" : ""}>🖥️ Theo máy (tự động)</option><option value="light" ${st.theme === "light" ? "selected" : ""}>☀️ Nền sáng</option><option value="dark" ${st.theme === "dark" ? "selected" : ""}>🌙 Nền tối</option></select></label>
  <label class="set">Giờ học mỗi ngày (dùng cho nhắc nhở lịch .ics)<input type="time" id="studyTime" value="${esc(st.studyTime || "20:00")}"></label>
  <hr style="border:0;border-top:1px solid var(--line)">
  <h3>🤖 Trò chuyện với AI trong app (nâng cao, không bắt buộc)</h3>
  <p class="muted">Không cần mục này để luyện nói: vào <b>Luyện nói → Nói chuyện với Claude</b> là dùng gói Claude sẵn có, không tốn thêm phí. Mục này chỉ dành cho ai muốn trò chuyện ngay trong JEnglish bằng API key riêng (trả phí theo mức dùng). Dùng API key Claude của riêng bạn: tạo tại <code>platform.claude.com</code> (Claude Console), nạp tiền trả theo mức dùng. Ước tính một buổi ~20 lượt: Opus 5.6 khoảng 0,1–0,2 USD; Haiku 5.5 dưới 0,01 USD. Key chỉ lưu trên máy này.</p>
  <label class="set">API key<input type="password" id="apiKey" autocomplete="off" placeholder="sk-ant-…" value="${esc(st.apiKey || "")}"></label>
  <label class="set">Model<select id="aiModel">${AI_MODELS.map(([v, n]) => `<option value="${v}" ${v === (st.aiModel || AI_MODELS[0][0]) ? "selected" : ""}>${n}</option>`).join("")}</select></label>
  <hr style="border:0;border-top:1px solid var(--line)">
  <h3>🎯 Bộ nhận giọng nói (chấm điểm luyện nói)</h3>
  <p class="muted">Chạy ngay trên máy, miễn phí. Lần đầu cần mạng để tải về, sau đó dùng offline.</p>
  <label class="set">Mô hình<select id="sttModel">${STT_MODELS.map(([v, n]) => `<option value="${v}" ${v === (st.sttModel || STT_DEF) ? "selected" : ""}>${n}</option>`).join("")}</select></label>
  <hr style="border:0;border-top:1px solid var(--line)">
  <h3>🔄 Cập nhật</h3><p class="muted">Phiên bản hiện tại: <b>v${esc(APP_VERSION)}</b>. ${PAD ? "App tự tải bản mới khi có mạng và dùng ngay từ lần mở sau." : "App tự kiểm tra bản mới mỗi lần mở."}</p>
  <div class="row" style="justify-content:flex-start"><button class="ghost" data-act="check-update">Kiểm tra cập nhật</button>${UPDATE && UPDATE.hasUpdate ? `<button data-act="do-update">Cập nhật lên v${esc(UPDATE.latest)}</button>` : ""}</div>
  ${UPDATE && UPDATE.msg ? `<p>${esc(UPDATE.msg)}</p>` : ""}
  <hr style="border:0;border-top:1px solid var(--line)">
  <h3>Sao lưu tiến độ</h3><p class="muted">Tiến độ được lưu trên máy này. Đăng nhập tài khoản JLife ở trên để dùng chung với máy khác, hoặc xuất file để tự cất một bản.</p>
  <div class="row" style="justify-content:flex-start"><button class="ghost" data-act="export">⬇️ Xuất file</button>
  <label class="ghost" style="padding:9px 14px;border:1.5px solid var(--line);border-radius:10px;cursor:pointer;color:var(--pri);font-weight:600">⬆️ Nhập file<input type="file" id="import" accept=".json" hidden></label>
  <button class="ghost" data-act="reset" style="color:var(--bad)">Xóa toàn bộ tiến độ</button></div></div>`;
}

// ---------- Tài khoản JLife ----------
const hhmm = t => { const d = new Date(t), p = n => String(n).padStart(2, "0"); return (dayStr(t) === today() ? "" : d.getDate() + "/" + (d.getMonth() + 1) + " ") + p(d.getHours()) + ":" + p(d.getMinutes()); };
function syncState(){ // [màu chấm, chữ]
  if (!SYNC || !SYNC.user) return ["", "Chưa đăng nhập JLife"];
  if (SYNC.st.offline) return ["off", "Mất mạng, sẽ đồng bộ sau"];
  if (SYNC.st.err) return ["bad", "Chưa đồng bộ được"];
  if (SYNC.st.busy && !SYNC.last) return ["off", "Đang đồng bộ…"];
  return ["ok", SYNC.last ? "Đã đồng bộ " + hhmm(SYNC.last) : "Đang đồng bộ…"];
}
let LOGIN = {busy: false, err: "", name: ""};
function accountCard(){
  const u = SYNC && SYNC.user;
  if (!u) return `<div class="card" id="acc"><h2 style="margin-top:0">👤 Tài khoản JLife</h2><p class="muted" style="margin-top:0">Đăng nhập cùng một tài khoản trên máy tính và máy tính bảng, tiến độ học sẽ tự đồng bộ.</p>
    <label class="set">Tên đăng nhập hoặc email<input type="text" id="jl-name" autocomplete="username" autocapitalize="none" spellcheck="false" value="${esc(LOGIN.name)}"></label>
    <label class="set">Mật khẩu<input type="password" id="jl-pass" autocomplete="current-password"></label>
    ${LOGIN.err || SYNC && SYNC.st.err ? `<div class="warn">${esc(LOGIN.err || SYNC.st.err)}</div>` : ""}
    <div class="row" style="justify-content:flex-start"><button data-act="sync-login" ${LOGIN.busy ? "disabled" : ""}>${LOGIN.busy ? "Đang đăng nhập…" : "Đăng nhập"}</button><button class="ghost" data-act="jlife-web">Tạo tài khoản ở jlifevn.com</button></div></div>`;
  return `<div class="card" id="acc"><h2 style="margin-top:0">👤 Tài khoản JLife</h2><div class="review-banner"><div><b>${esc(u.fullName || u.username)}</b> <span class="muted">@${esc(u.username)}</span><br><span class="muted"><i class="sdot ${syncState()[0]}"></i>${syncState()[1]}</span></div>
    <div class="row" style="margin:0"><button class="ghost small" data-act="sync-now" ${SYNC.st.busy ? "disabled" : ""}>Đồng bộ ngay</button><button class="ghost small" data-act="sync-out">Đăng xuất</button></div></div>
    ${SYNC.st.err ? `<div class="warn" style="margin:10px 0 0">${esc(SYNC.st.err)}</div>` : ""}</div>`;
}
async function syncLogin(){
  const n = document.getElementById("jl-name").value.trim(), p = document.getElementById("jl-pass").value; if (LOGIN.busy) return;
  LOGIN = {busy: false, err: "", name: n};
  if (!n || !p) { LOGIN.err = "Nhập tên đăng nhập và mật khẩu nhé."; return render(); }
  LOGIN.busy = true; render();
  LOGIN.err = await SYNC.login(n, p); LOGIN.busy = false;
  if (!LOGIN.err) { applyTheme(); toast("Đã đăng nhập JLife"); }
  render();
}
// Dữ liệu từ máy khác về: chỉ vẽ lại những màn hình không làm dở việc gì.
const CALM = ["today", "home", "calendar", "day", "stats", "speakhub", "spkpath", "welcome", "settings", "unit", "review"];
function syncPaint(){
  if (VIEW.name === "welcome" && (S.placeSeen || S.place != null || S.xp)) return go({name:"today"});
  const f = document.activeElement, typing = f && $app.contains(f) && /^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName) && f.type !== "checkbox";
  if (CALM.includes(VIEW.name) && !DR && !typing) { const y = scrollY; render(); scrollTo(0, y); return; }
  const s = $app.querySelector(".syncst"); if (s) s.innerHTML = `<i class="sdot ${syncState()[0]}"></i>${syncState()[1]}`;
}

// ---------- Bài kiểm tra xếp lớp (thích ứng: lên cấp khi đúng ≥ 4/5) ----------
const PT_PER = 5, PT_PASS = 4;
let PT = null;
function ptBuild(li){
  const l = LEVELS[li], qs = shuffle(l.units.flatMap(u => u.qs)).slice(0, 3), ws = l.units.flatMap(u => u.words);
  const items = qs.map(q => ({prompt: q.q, sub: "Chọn đáp án đúng", answer: q.c, options: shuffle(q.opts)}));
  shuffle(ws).slice(0, 2).forEach(w => items.push({prompt: w.vi, sub: "Từ tiếng Anh nào có nghĩa này?", answer: w.en, options: shuffle([w.en, ...pick(ws.filter(x => x.en !== w.en), 3).map(x => x.en)])}));
  return shuffle(items);
}
function startPlace(){ PT = {li: 0, items: ptBuild(0), i: 0, ok: 0, log: []}; go({name:"place"}); }
function vWelcome(){
  return `<div class="card center"><div style="font-size:3em">👋</div><h2>Chào mừng đến với JEnglish!</h2>
  <p>Làm bài kiểm tra xếp lớp ngắn (5 đến 25 câu, khoảng 3–10 phút) để bắt đầu đúng trình độ của bạn.<br><span class="muted">Bài test đi từ dễ đến khó và dừng khi bạn không còn trả lời chắc chắn.</span></p>
  <div class="row"><button data-act="place-start">📝 Làm bài kiểm tra</button><button class="ghost" data-act="place-skip">Học từ đầu (A1)</button></div></div>
  ${SYNC && SYNC.user ? "" : `<div class="card center"><b>Đã học JEnglish trên máy khác?</b><p class="muted" style="margin:4px 0 0">Đăng nhập tài khoản JLife để lấy lại tiến độ.</p><div class="row"><button class="ghost" data-act="settings">Đăng nhập JLife</button></div></div>`}`;
}
function vPlace(){
  const it = PT.items[PT.i], l = LEVELS[PT.li], done = PT.li * PT_PER + PT.i;
  return `<button class="back" data-act="place-quit">← Thoát</button>
  <div class="qtop"><span class="badge" style="background:${l.color};color:#fff;border-radius:8px;padding:2px 10px;font-weight:800">${l.id}</span><div class="bar"><i style="width:${Math.round(done / (LEVELS.length * PT_PER) * 100)}%"></i></div><span class="muted">Câu ${done + 1}</span></div>
  <div class="card"><div class="muted center">${esc(it.sub)}</div>
  <div class="prompt ${it.prompt.length < 25 ? "big" : ""}">${esc(it.prompt).replace("___", "<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>")}</div>
  <div class="opts">${it.options.map((o, k) => `<button class="opt" data-act="place-ans" data-k="${k}"><kbd>${k + 1}</kbd>${esc(o)}</button>`).join("")}
  <button class="opt" data-act="place-ans" data-k="-1" style="color:var(--muted)"><kbd>?</kbd>Tôi không biết</button></div></div>`;
}
function placeAnswer(k){
  const it = PT.items[PT.i];
  if (k >= 0 && it.options[k] === it.answer) PT.ok++;
  if (++PT.i < PT.items.length) return render();
  PT.log.push({lv: LEVELS[PT.li].id, ok: PT.ok});
  const passed = PT.ok >= PT_PASS;
  if (passed && PT.li + 1 < LEVELS.length) { PT.li++; PT.items = ptBuild(PT.li); PT.i = 0; PT.ok = 0; return render(); }
  // Đạt hết → C1; không đạt cấp X → học từ cấp X
  planChange(() => { S.place = PT.li; S.placeSeen = true; }); planAuto(g => g.act === "place-start");
  go({name:"placeResult", log: PT.log, all: passed}); PT = null;
}
function vPlaceResult(){
  const l = LEVELS[S.place];
  return `<div class="card result"><div style="font-size:3em">🎓</div><h2>Trình độ đề xuất của bạn</h2>
  <div class="score" style="color:${l.color}">${l.id}</div><p><b>${esc(l.name)}</b></p>
  <table style="max-width:320px;margin:10px auto">${VIEW.log.map(r => `<tr><td>${r.lv}</td><td>${r.ok}/${PT_PER} câu đúng</td><td>${r.ok >= PT_PASS ? "✅" : "—"}</td></tr>`).join("")}</table>
  <p class="muted">${S.place > 0 ? `Các bài cấp thấp hơn đã được mở để bạn ôn lại khi cần. ` : ""}${VIEW.all ? "Bạn đã vượt qua mọi cấp, hãy bắt đầu với phần nâng cao!" : `Bạn bắt đầu từ bài 1 của cấp ${l.id}.`}<br>Có thể làm lại bài kiểm tra bất cứ lúc nào trong ⚙️ Cài đặt.</p>
  <div class="row"><button data-act="unit" data-id="${l.units[0].id}">Bắt đầu ${l.id} · Bài 1 →</button><button class="ghost" data-act="goal-edit">🎯 Đặt mục tiêu dài hạn</button></div></div>`;
}

// ---------- Luyện viết (IELTS Writing Task 2) ----------
let WT = null, saveT = null;
const W_CHECK = ["Trả lời đủ mọi phần của đề", "Mở bài nêu rõ quan điểm / hướng bài", "Mỗi đoạn thân bài có một ý chính + ví dụ", "Dùng từ nối tự nhiên, không lặp lại", "Có ít nhất 2–3 câu phức đúng", "Từ vựng đa dạng, không lặp một từ quá nhiều", "Kết bài tóm tắt, không thêm ý mới", "Đủ 250 từ trở lên"];
function markUsed(id, xp){ S.scores[id] = S.scores[id] || {}; if (!S.scores[id].used) addXp(xp); S.scores[id].used = 1; save(); planAuto(g => g.act === "start" && g.id === id); }
const wordCount = t => (t.trim().match(/[A-Za-z0-9'’-]+/g) || []).length;
function fmt(ms){ ms = Math.max(0, ms); const m = Math.floor(ms / 60000), s = Math.floor(ms % 60000 / 1000); return m + ":" + String(s).padStart(2, "0"); }
function vWrite(){
  const u = uById(VIEW.id), p = VIEW.p, txt = S.drafts[p] || "";
  return `<button class="back" data-act="unit" data-id="${u.id}">← Quay lại</button>
  <div class="card"><div class="review-banner"><b>Đề ${p + 1}/${WRITING_PROMPTS.length}</b><span><button class="ghost small" data-act="w-prev">←</button> <button class="ghost small" data-act="w-next">→</button></span></div>
  <p><i>${esc(WRITING_PROMPTS[p])}</i></p><p class="muted">Write at least 250 words. Khuyến nghị: 40 phút.</p>
  <textarea id="essay" spellcheck="false" placeholder="Bắt đầu viết ở đây… (đồng hồ chạy khi bạn gõ chữ đầu tiên)">${esc(txt)}</textarea>
  <div class="review-banner"><span>📝 <b id="wc">${wordCount(txt)}</b> / 250 từ</span><span>⏱️ <b id="tm">${WT ? fmt(40 * 60e3 - (Date.now() - WT)) : "40:00"}</b></span></div></div>
  <div class="card"><h3 style="margin-top:0">Tự kiểm tra trước khi nộp</h3>${W_CHECK.map(c => `<label class="set" style="margin:6px 0"><input type="checkbox"> ${esc(c)}</label>`).join("")}
  <div class="row"><button class="ghost" data-act="w-claude">💬 Nhờ Claude sửa bài</button><button data-act="w-done">✅ Đã luyện xong đề này</button></div>
  <p class="muted">Bài viết được tự lưu trên máy. Nếu có mạng, có thể dán bài vào Cambridge "Write & Improve" để được chấm thêm.</p></div>`;
}
// Viết theo chủ đề của bài (lộ trình chính)
const UW_CHECK = ["Trả lời đủ các ý trong đề", "Mỗi câu có chủ ngữ và động từ", "Kiểm tra thì của động từ", "Danh từ số nhiều có -s, He/She/It có -s ở động từ", "Dùng ít nhất 3 từ mới của bài", "Viết hoa đầu câu, chấm câu đúng"];
const uwKey = id => "u:" + id;
function checkPrompt(task, text, lv){
  return `I'm a Vietnamese learner of English, around CEFR ${lv}. Please check my writing.
Task: ${task}

My writing:
${text}

Please: 1) give me a corrected version, 2) list my most important mistakes and explain each one briefly in Vietnamese, 3) suggest 3 better words or phrases, 4) estimate my level (CEFR, and IELTS band if it is an essay).`;
}
function askCheck(task, text, lv){
  if (wordCount(text) < 10) return toast("Hãy viết vài câu trước đã");
  const full = checkPrompt(task, text, lv); copyText(full);
  const short = "Please check my English writing. I will paste it in my next message.";
  const q = encodeURIComponent(full).length < 1800 ? full : short; // liên kết quá dài có thể không mở được trên Windows
  const url = "https://claude.ai/new?q=" + encodeURIComponent(q);
  if (window.jeOpenURL) window.jeOpenURL(url); else window.open(url, "_blank");
  toast(q === full ? "Đã mở Claude với bài viết của bạn" : "Đã sao chép bài viết: dán vào ô chat của Claude");
}
function vUWrite(){
  const u = uById(VIEW.id), w = u.w, txt = S.drafts[uwKey(u.id)] || "", done = (S.scores[u.id] || {}).uwrite;
  return `<button class="back" data-act="unit" data-id="${u.id}">← Quay lại bài</button>
  <div class="card"><span class="muted">${u.lv} · Viết theo chủ đề · ${esc(u.t)}</span><p class="prompt" style="text-align:left;margin:6px 0">${esc(w.p)}</p>
  <ul class="muted">${w.h.trim().split("\n").map(x => `<li>${esc(x)}</li>`).join("")}</ul>
  <textarea id="essay" data-min="${w.n}" style="min-height:220px" spellcheck="false" placeholder="Viết ít nhất ${w.n} từ…">${esc(txt)}</textarea>
  <div class="review-banner"><span>📝 <b id="wc">${wordCount(txt)}</b> / ${w.n} từ</span><span class="muted">Tự lưu trên máy</span></div>
  <div class="row"><button class="ghost" data-act="uw-claude">💬 Nhờ Claude sửa bài</button><button data-act="uw-done">✅ Viết xong, xem bài mẫu</button></div></div>
  ${done ? `<div class="card"><h3 style="margin-top:0">Bài mẫu</h3><div class="essay">${esc(w.m).split("\n\n").map(x => `<p>${x.replace(/\n/g, "<br>")}</p>`).join("")}</div><div class="row">${sayBtn(w.m, "🔊 Nghe bài mẫu")}</div></div>
  <div class="card"><h3 style="margin-top:0">Tự kiểm tra bài của bạn</h3>${UW_CHECK.map(c => `<label class="set" style="margin:6px 0"><input type="checkbox"> ${esc(c)}</label>`).join("")}<div class="row">${finBtn({kind:"act", id: u.id, k:"uwrite"})}</div></div>` : ""}`;
}
function updWrite(){
  const el = document.getElementById("essay"), wc = document.getElementById("wc");
  if (el && wc) { const n = wordCount(el.value); wc.textContent = n; wc.style.color = n >= (+el.dataset.min || 250) ? "var(--ok)" : ""; }
}

// ---------- Luyện nói (IELTS Speaking) có ghi âm ----------
let TIMER = null, REC = null, RECURL = null, RECERR = "";
function vSpeak(){
  const u = uById(VIEW.id), list = SPK.filter(x => x.part === VIEW.part), q = list[VIEW.i % list.length];
  let t = "";
  if (TIMER) t = TIMER.phase === "prep" ? `Chuẩn bị: <b data-timer>${fmt(TIMER.end - Date.now())}</b>` : `Đang nói: <b data-timer>${fmt(TIMER.end - Date.now())}</b>`;
  return `<button class="back" data-act="unit" data-id="${u.id}">← Quay lại</button>
  <div class="tabs">${[1,2,3].map(n => `<button class="${n === VIEW.part ? "on" : ""}" data-act="s-part" data-p="${n}">Part ${n}</button>`).join("")}</div>
  <div class="card"><span class="muted">Part ${VIEW.part} · Câu ${VIEW.i % list.length + 1}/${list.length}</span>
  <p class="prompt" style="text-align:left">${esc(q.q)}</p>
  <div class="row" style="justify-content:flex-start">${sayBtn(q.q, "🔊 Nghe câu hỏi")}
  <button class="ghost small" data-act="s-timer">⏱️ ${VIEW.part === 2 ? "1 phút chuẩn bị + 2 phút nói" : "Bấm giờ 45 giây"}</button></div>
  <p id="timerbox">${t}</p>
  <div class="row"><button data-act="rec" ${REC ? `style="background:var(--bad)"` : ""}>${REC ? "⏹ Dừng ghi âm" : "🎙️ Ghi âm câu trả lời"}</button></div>
  ${RECERR ? `<div class="warn">${esc(RECERR)}</div>` : ""}
  ${RECURL ? `<p class="center">Nghe lại bài nói của bạn:</p><audio controls src="${RECURL}" style="width:100%"></audio>` : ""}
  <div class="row"><button class="ghost" data-act="s-ans">${VIEW.showA ? "Ẩn" : "Xem"} câu trả lời mẫu</button><button class="ghost" data-act="s-next">Câu khác →</button>${(S.scores[u.id] || {}).used ? finBtn({kind:"act", id: u.id, k:"speak"}) : ""}</div>
  ${VIEW.showA ? `<div class="fb ok"><p style="margin-top:0">${esc(q.a)}</p>${sayBtn(q.a, "🔊 Nghe bài mẫu")}</div>` : ""}</div>
  <p class="muted">Mẹo: so sánh bản ghi âm với bài mẫu – chú ý âm cuối, đuôi -s / -ed và độ trôi chảy.</p>`;
}
async function recToggle(){
  if (REC) return recStop();
  RECERR = "";
  try {
    const st = await navigator.mediaDevices.getUserMedia({audio: true});
    const r = new MediaRecorder(st), chunks = [];
    r.ondataavailable = e => chunks.push(e.data);
    r.onstop = () => {
      st.getTracks().forEach(t => t.stop());
      if (r.discard) return;
      if (RECURL) URL.revokeObjectURL(RECURL);
      RECURL = URL.createObjectURL(new Blob(chunks, {type: r.mimeType}));
      markUsed(VIEW.id, 20); render();
    };
    REC = r; r.start(); render();
  } catch (e) { RECERR = "Không mở được micro. Hãy kiểm tra micro và cho phép ứng dụng dùng micro. (" + e.name + ")"; render(); }
}
function recStop(discard){
  if (!REC) return;
  const r = REC; REC = null; r.discard = !!discard;
  try { r.stop(); } catch(e) {}
  if (!discard) render();
}
function tick(){
  if (VIEW.name === "write" && WT) { const el = document.getElementById("tm"); if (el) el.textContent = fmt(40 * 60e3 - (Date.now() - WT)); }
  if (VIEW.name === "speak" && TIMER) {
    if (Date.now() >= TIMER.end) {
      if (TIMER.phase === "prep") { TIMER = {phase:"talk", end: Date.now() + 120e3}; speak("Please start speaking now."); render(); }
      else { TIMER = null; speak("Thank you."); if (REC) recStop(); else render(); }
      return;
    }
    const el = $app.querySelector("[data-timer]"); if (el) el.textContent = fmt(TIMER.end - Date.now());
  }
}

// =====================================================================
// v2: Giao diện mới, lịch học 2027, hội thoại nhập vai, AI luyện nói, thống kê, tự cập nhật
// =====================================================================
const RP = ROLEPLAYS.map(r => ({...r, lines: lines(r.s).map(p => p[0] === "P" ? {who:"P", text:p[1]} : {who:"U", text:p[1], kw:(p[2] || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean), hint:p[3] || ""})}));
const NAV = [["today","🏠","Hôm nay"],["home","📚","Lộ trình"],["speakhub","🎙️","Luyện nói"],["review","🔁","Ôn tập"],["calendar","📅","Lịch 2027"],["stats","📊","Thống kê"],["settings","⚙️","Cài đặt"]];
const NAVOF = {unit:"home", learn:"home", grammar:"home", quiz:"home", result:"home", goal:"today", uwrite:"home", write:"speakhub", speak:"speakhub", role:"speakhub", chat:"speakhub", place:"home", placeResult:"home", day:"calendar"};
function shell(body){
  const cur = NAVOF[VIEW.name] || VIEW.name, due = dueWords().length, mins = planMinutesDone(today());
  return `<div class="layout"><nav class="side">
    <div class="brand" data-act="nav" data-v="today">${LOGO}<span>J<b>English</b></span></div>
    ${NAV.map(([v, ic, n]) => `<button class="nav${cur === v ? " on" : ""}" data-act="nav" data-v="${v}"><span class="ni">${ic}</span><span class="nl">${n}${v === "review" && due ? ` <em>${due}</em>` : ""}</span></button>`).join("")}
    <div class="side-foot"><button class="syncst" data-act="settings"><i class="sdot ${syncState()[0]}"></i>${syncState()[1]}</button><div>🔥 <b>${streakNow()}</b> ngày liên tiếp</div><div>⏱️ Hôm nay: <b>${mins}</b>/90 phút</div><div class="muted">v${esc(APP_VERSION)} · <button class="themebtn" data-act="theme-cycle" title="Đổi giao diện sáng/tối">${({light: "☀️ Sáng", dark: "🌙 Tối"})[S.settings.theme] || "🖥️ Theo máy"}</button></div></div>
  </nav><main><div class="wrap">${UPDATE && UPDATE.hasUpdate ? `<div class="update-bar">🔄 Đã có phiên bản mới <b>v${esc(UPDATE.latest)}</b>. ${UPDATE.ready ? "Đã tải xong, sẽ dùng từ lần mở sau. " : ""}<button class="small" data-act="do-update">${UPDATE.ready ? "Dùng ngay" : "Cập nhật ngay"}</button></div>` : ""}
  <div class="topstats"><span class="stat">⭐ ${S.dayXp[today()] || 0}/${S.settings.goal} XP</span><span class="stat">📚 ${Object.keys(S.srs).length} từ</span><span class="stat">🔥 ${streakNow()}</span></div>
  ${body}</div></main></div>`;
}

// ---------- Lịch học 2027 ----------
const PLAN_Y = 2027, P0 = new Date(PLAN_Y, 0, 1);
const DOW = ["Chủ nhật","Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"];
const ds = d => d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
const parseDs = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
function dayIdx(d){ return Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - P0) / DAY); }
const STUDY_WEEKS = 42; // 52 tuần trừ 10 tuần củng cố
let SEQ_CACHE = null;
function planOrder(pl, g){ // thứ tự mọi bài cho người bắt đầu ở cấp pl với mục tiêu g
  const core = UNITS.filter(u => LV_IDX[u.lv] >= pl);
  const toeic = XTRACKS[1].units, ielts = XTRACKS[2].units.filter(u => !u.skill);
  const track = g === "ielts" ? ielts : g === "toeic" ? toeic : [];
  const seq = []; let ti = 0;
  core.forEach(u => { seq.push(u); if (LV_IDX[u.lv] >= 2 && ti < track.length) seq.push(track[ti++]); });
  while (ti < track.length) seq.push(track[ti++]);
  // Hết bài đúng cấp thì thêm bài chủ đề IELTS/TOEIC (mục tiêu tổng quát), rồi bài củng cố ở cấp ngay dưới
  const lower = LEVELS.slice(0, pl).reverse().flatMap(l => l.units), mixed = ielts.flatMap((u, i) => [u, toeic[i]]).filter(Boolean);
  return seq.concat(g === "general" ? mixed.concat(lower) : lower.concat(g === "ielts" ? toeic : ielts));
}
const planNow = () => ({n: 0, place: S.place || 0, goal: S.goal ? S.goal.type : "general"});
// Các mốc đổi cấp hoặc mục tiêu: bài của những tuần đã qua giữ nguyên, các tuần sau xếp lại và không lặp bài đã học
function planSeq(){
  const hist = S.planHist && S.planHist.length ? S.planHist : [planNow()], key = JSON.stringify(hist);
  if (SEQ_CACHE && SEQ_CACHE.key === key) return SEQ_CACHE.seq;
  let seq = [];
  hist.forEach(h => { seq = seq.slice(0, h.n); seq = seq.concat(planOrder(h.place, h.goal).filter(u => !seq.includes(u))); });
  seq = seq.slice(0, STUDY_WEEKS);
  SEQ_CACHE = {key, seq}; return seq;
}
function planChange(change){ // gọi khi đổi cấp hoặc mục tiêu
  const old = planNow(); change();
  const cur = planNow(); if (cur.place === old.place && cur.goal === old.goal) return save();
  const i = dayIdx(new Date()), w = Math.min(51, Math.floor(i / 7));
  const n = i < 0 ? 0 : w + 1 - Math.floor((w + 1) / 5);   // áp dụng từ tuần học kế tiếp
  S.planHist = (S.planHist || [old]).filter(h => h.n < n).concat([{...cur, n}]); save();
}
const isReviewWeek = w => (w + 1) % 5 === 0;               // tuần 5, 10, 15… là tuần củng cố
function weekUnit(w){ if (isReviewWeek(w)) return null; const n = w - Math.floor((w + 1) / 5); return planSeq()[n] || null; }
// Việc chính của 5 ngày trong tuần, mỗi ngày 35 phút: [hoạt động, số phút]
const MAIN_ACT = {
  core:  [[["learn",20],["vocab",15]], [["grammar",20],["listen",15]], [["lis",20],["grammar",15]], [["read",20],["vocab",15]], [["test",35]]],
  toeic: [[["learn",20],["vocab",15]], [["grammar",20],["qr",15]],     [["lis",20],["listen",15]],  [["read",20],["vocab",15]], [["test",35]]],
  ielts: [[["learn",20],["vocab",15]], [["grammar",20],["listen",15]], [["lis",20],["grammar",15]], [["read",20],["vocab",15]], [["test",35]]]};
const EXT = [["Nghe BBC 6 Minute English", "Nghe 1 tập (bbc.co.uk/learningenglish), ghi lại 5 từ mới.", "cần mạng"],
  ["Xem video / phim có phụ đề tiếng Anh", "Xem 15 phút, bật phụ đề tiếng Anh, nhại lại 3 câu hay.", "cần mạng"],
  ["Đọc mở rộng", "Đọc 1 bài trên LearnEnglish (British Council) hoặc báo tiếng Anh dễ, gạch chân từ mới.", "cần mạng"],
  ["Shadowing câu ví dụ", "Mở bài đang học, nghe từng câu ví dụ và nhại lại ngay sau giọng đọc.", ""]];
function planDay(d){
  const i = dayIdx(d); if (i < 0 || i > 364) return null;
  const w = Math.min(51, Math.floor(i / 7)), dow = d.getDay(), u = weekUnit(w), T = [];
  const add = (m, t, sub, go) => T.push({m, t, sub, go});
  const last = [1,2].map(k => weekUnit(w - k)).find(Boolean), lvRef = u || last; // bài tuần trước, để ôn và viết
  const examReady = !lvRef || lvRef.track !== "core" || LV_IDX[lvRef.lv] >= 2;    // Task 2 chỉ xếp từ cấp B1
  const rp = RP[(i + w) % RP.length], pron = XTRACKS[0].units[w % 6];
  const speakTask = () => (S.goal && S.goal.type === "ielts" && w >= 16 && i % 2 === 0) ? add(15, "IELTS Speaking", "Trả lời 2 câu hỏi, ghi âm và nghe lại", {act:"start", k:"speak", id:"IELTS-6"})
    : (i % 3 === 0) ? add(15, "Nói chuyện với Claude", "Bật giọng nói, nói ít nhất 6 lượt về một chủ đề", {act:"chat"})
    : add(15, "Hội thoại: " + rp.t, rp.scene, {act:"role", id: rp.id});
  if (dow >= 1 && dow <= 5) {
    add(10, "Ôn tập từ vựng", "Ôn các từ đến hạn (lặp lại ngắt quãng)", {act:"review"});
    let wd = 0; for (let j = w * 7; j < i; j++) { const x = new Date(PLAN_Y, 0, 1 + j).getDay(); if (x >= 1 && x <= 5) wd++; }
    if (u) MAIN_ACT[u.track][Math.min(4, wd)].forEach(([k, m]) => add(m, `${actName(u, k)} – ${u.t}`, `${trackOf(u) ? trackOf(u).name : u.lv} · Bài ${u.no}`, {act:"start", k, id: u.id, once: !MAIN_ACT[u.track].slice(0, Math.min(4, wd)).some(a => a.some(([x]) => x === k))}));
    else if (isReviewWeek(w)) {
      const prev = [1,2,3,4].map(k => weekUnit(w - k)).filter(Boolean);
      const pu = prev[(wd > 3 ? 3 : wd) % Math.max(1, prev.length)];
      if (wd === 3) add(35, "Kiểm tra trình độ", "Làm lại bài kiểm tra xếp lớp để đo tiến bộ", {act:"place-start"});
      else if (pu) add(35, `Củng cố: ${pu.t}`, "Kiểm tra tổng hợp, sau đó làm lại phần còn yếu", {act:"start", k:"test", id: pu.id});
      else add(35, "Củng cố tổng hợp", "Ôn lại các bài đã học", {act:"nav", v:"home"});
    } else add(35, "Tự học nâng cao", EXT[i % 3][1], null);
    if (w < 6 || dow === 3) add(15, "Phát âm: " + pron.t, "Nghe phân biệt các cặp âm dễ nhầm", {act:"start", k:"pron", id: pron.id});
    else { const e = EXT[(i + 3) % 4]; add(15, e[0], e[1], e[0].startsWith("Shadowing") && u ? {act:"unit", id: u.id} : null); }
    { const sw = spkWeekFor(w), SW = SPEAK_PATH[sw];
      if (dow === 4) add(15, "Nói đoạn dài – Tuần " + (sw + 1), SW[1] + " · cần 8 câu đạt để mở khóa", {act:"spk", w: sw, k:"p"});
      else add(15, "Luyện nói có chấm điểm – Tuần " + (sw + 1), SW[1] + " · nói 8 câu, dưới " + SPK_PASS + "% phải nói lại", {act:"spk", w: sw}); }
    if (S.goal && S.goal.type === "ielts" && dow === 4 && w >= 12 && examReady) add(15, "IELTS Writing", "Lập dàn ý + viết mở bài cho đề Task 2 của thứ Bảy", {act:"start", k:"write", id:"IELTS-5", p: w + 1});
    else { const e = EXT[i % 3]; add(15, e[0], e[1], null); }
  } else if (dow === 6) {
    const back = last || u;
    add(30, back ? "Ôn bài: " + back.t : "Ôn tập từ vựng", back ? "Làm lại phần có điểm thấp nhất và dò lại từ vựng" : "Ôn các từ đến hạn", back ? {act:"unit", id: back.id} : {act:"review"});
    if (S.goal && S.goal.type === "ielts" && examReady) add(30, "IELTS Writing Task 2", "Viết một bài hoàn chỉnh, tự kiểm tra theo checklist", {act:"start", k:"write", id:"IELTS-5", p: w});
    else if (back && back.w) add(30, "Viết: " + back.t, `Viết ít nhất ${back.w.n} từ, sau đó so với bài mẫu`, {act:"start", k:"uwrite", id: back.id, once: true});
    else add(30, "Luyện viết", "Viết đoạn văn 120–150 từ theo đề", {act:"start", k:"write", id:"IELTS-5", p: w});
    add(30, EXT[1][0], EXT[1][1], null);
  } else {
    speakTask(); T[T.length - 1].m = 30;
    add(30, "Ôn tập + phát âm", "Ôn từ đến hạn, sau đó luyện lại một bài phát âm", {act:"review"});
    add(30, EXT[2][0], EXT[2][1], null);
  }
  return {i, w, dow, u, rev: isReviewWeek(w), tasks: T};
}
// Việc đã xong của một ngày = việc đã đánh dấu + phần của bài tuần đã đạt từ trước (học sớm hơn lịch vẫn được tính)
function taskEarned(x){ const g = x.go; if (!g || !g.once) return false; const s = S.scores[g.id] || {}; return g.k === "uwrite" ? !!s.uwrite : (s[g.k] || 0) >= PASS; }
function planState(dstr){
  const st = S.plan[dstr] || [], p = planDay(planDate(dstr)); if (!p) return st;
  return [...new Set([...st, ...p.tasks.map((x, k) => taskEarned(x) ? k : -1).filter(k => k >= 0)])];
}
function planMinutesDone(dstr){ const d = parseDs(dstr), p = planDay(d < P0 ? P0 : d); if (!p) return 0; const st = planState(dstr); return p.tasks.reduce((t, x, k) => t + (st.includes(k) ? x.m : 0), 0); }
function planMark(dstr, k, on){
  const st = (S.plan[dstr] || []).filter(x => x !== k); if (on) st.push(k); S.plan[dstr] = st; save();
}
let PLANREF = null; // {d, k}: việc trong lịch vừa bấm "Bắt đầu", để đánh dấu đúng ngày và quay về đúng chỗ
function planAuto(match){ // tự đánh dấu việc hôm nay khi hoàn thành hoạt động tương ứng
  const t = new Date(), d = t < P0 ? P0 : t, p = planDay(d); if (!p) return;
  p.tasks.forEach((x, k) => { if (x.go && match(x.go)) planMark(today(), k, true); });
  const r = PLANREF, rp = r && planDay(planDate(r.d)), rt = rp && rp.tasks[r.k];
  if (rt && rt.go && match(rt.go)) planMark(r.d, r.k, true);
}
// Nút "Hoàn thành" cuối mỗi phần: ghi nhận đã học xong (điểm giữ nguyên) rồi quay về lịch hoặc bài học
const finKey = k => "fin_" + k;
const finBtn = (data, label) => `<button data-act="finish" ${Object.entries(data).map(([k, v]) => `data-${k}="${esc(v)}"`).join(" ")}>${label || "✅ Hoàn thành"}</button>`;
function finish(d){
  const ref = PLANREF;
  if (d.kind === "act") {
    S.scores[d.id] = S.scores[d.id] || {}; S.scores[d.id][finKey(d.k)] = 1; save();
    planAuto(g => g.act === "start" && g.id === d.id && g.k === d.k);
  } else if (d.kind === "spk") planAuto(g => g.act === "spk" && +g.w === +d.w && (g.k === "p") === (d.k === "p"));
  else planAuto(g => g.act === d.kind && (!d.id || g.id === d.id));
  PLANREF = null;
  if (ref) go(ref.d === today() ? {name:"today"} : {name:"day", d: ref.d});
  else go(d.kind === "act" ? {name:"unit", id: d.id} : {name:"today"});
  toast("✅ Đã ghi nhận hoàn thành");
}
function taskHtml(x, k, dstr, done){
  return `<div class="task${done ? " done" : ""}"><label><input type="checkbox" data-plan="${k}" data-d="${dstr}" ${done ? "checked" : ""} ${taskEarned(x) ? `disabled title="Phần này đã đạt"` : ""}></label>
    <div class="tinfo"><b>${esc(x.t)}</b><small class="muted">${esc(x.sub || "")}</small></div><span class="tmin">${x.m}′</span>
    ${x.go ? `<button class="small" data-act="plan-go" data-k="${k}" data-d="${dstr}">Bắt đầu</button>` : done ? `<span class="muted small-note">✅ đã xong</span>` : `<button class="small ghost" data-act="plan-done" data-k="${k}" data-d="${dstr}">Hoàn thành</button>`}</div>`;
}
function ring(p){ const r = 34, c = 2 * Math.PI * r; return `<svg class="ring" viewBox="0 0 80 80"><circle cx="40" cy="40" r="${r}" class="rb"/><circle cx="40" cy="40" r="${r}" class="rf" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}"/><text x="40" y="45" text-anchor="middle">${Math.round(p * 100)}%</text></svg>`; }
function dayCard(d, dstr, title){
  const p = planDay(d); if (!p) return `<div class="card">Ngày này nằm ngoài lịch năm ${PLAN_Y}.</div>`;
  const st = planState(dstr), total = p.tasks.reduce((t, x) => t + x.m, 0), done = p.tasks.reduce((t, x, k) => t + (st.includes(k) ? x.m : 0), 0);
  return `<div class="card"><div class="dayhead">${ring(done / total)}<div><span class="muted">${esc(title)}</span><h2 style="margin:2px 0">${DOW[p.dow]}, ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}</h2>
    <span class="muted">Tuần ${p.w + 1}/52 · ${p.rev ? "Tuần củng cố" : p.u ? "Chủ đề tuần: " + esc(p.u.t) : "Tự học nâng cao"} · ${done}/${total} phút</span></div></div>
    <div class="tasks">${p.tasks.map((x, k) => taskHtml(x, k, dstr, st.includes(k))).join("")}</div></div>`;
}
function vToday(){
  const now = new Date(), before = now < P0;
  let h = "";
  if (!S.goal) h += roadmap();
  if (before) {
    const n = Math.ceil((P0 - now) / DAY);
    h += `<div class="card hero"><h2 style="margin:0">🎆 Lộ trình 2027 bắt đầu sau ${n} ngày</h2><p class="muted" style="margin:4px 0 0">Mỗi ngày 90 phút, 52 tuần, từ ${CEFR[S.place || 0]} đến mục tiêu của bạn. Bạn có thể học thử ngày đầu tiên ngay bây giờ – tiến độ sẽ được tính cho hôm nay.</p></div>`;
    h += dayCard(P0, today(), "Học thử · Ngày 1");
  } else h += dayCard(now, today(), "Hôm nay");
  if (S.goal) h += roadmap();
  const due = dueWords().length;
  h += `<div class="grid2"><div class="card"><b>🔁 Ôn tập</b><p class="muted">${due ? due + " từ đang đến hạn ôn" : "Chưa có từ nào đến hạn"}</p><button class="ghost" data-act="nav" data-v="review">Mở ôn tập</button></div>
    <div class="card"><b>🎙️ Luyện nói</b><p class="muted">Hội thoại nhập vai${S.settings.apiKey ? " hoặc trò chuyện với AI" : ""}</p><button class="ghost" data-act="nav" data-v="speakhub">Bắt đầu nói</button></div></div>`;
  return h;
}
function vCalendar(){
  const now = new Date();
  let h = `<div class="card"><div class="review-banner"><div><h2 style="margin:0">📅 Lịch học năm ${PLAN_Y}</h2><span class="muted">90 phút mỗi ngày · nhấn vào một ngày để xem kế hoạch</span></div>
    <button class="ghost small" data-act="ics">⬇️ Thêm nhắc nhở vào lịch điện thoại (.ics)</button></div>
    <div class="legend"><span><i class="c3"></i>Hoàn thành</span><span><i class="c2"></i>Một phần</span><span><i class="c1"></i>Bỏ lỡ</span><span><i class="crev"></i>Tuần củng cố</span></div></div><div class="months">`;
  for (let m = 0; m < 12; m++) {
    const first = new Date(PLAN_Y, m, 1), nd = new Date(PLAN_Y, m + 1, 0).getDate(), pad = (first.getDay() + 6) % 7;
    h += `<div class="month"><b>Tháng ${m + 1}</b><div class="mgrid">${["T2","T3","T4","T5","T6","T7","CN"].map(x => `<span class="mh">${x}</span>`).join("")}${"<span></span>".repeat(pad)}`;
    for (let d = 1; d <= nd; d++) {
      const dt = new Date(PLAN_Y, m, d), key = ds(dt), p = planDay(dt), mins = planMinutesDone(key);
      const cls = mins >= 90 ? "c3" : mins > 0 ? "c2" : dt < now && ds(dt) !== today() ? "c1" : "";
      h += `<button class="dcell ${cls}${p && p.rev ? " rev" : ""}${key === today() ? " now" : ""}" data-act="day" data-d="${key}" title="${d}/${m + 1}: ${mins}/90 phút">${d}</button>`;
    }
    h += `</div></div>`;
  }
  return h + `</div>`;
}
function vDay(){ const d = parseDs(VIEW.d); return `<button class="back" data-act="nav" data-v="calendar">← Lịch năm</button>` + dayCard(d, VIEW.d, "Kế hoạch ngày"); }
function exportIcs(){
  const [hh, mm] = (S.settings.studyTime || "20:00").split(":");
  const end = new Date(2027, 0, 1, +hh, +mm + 90), pad = n => String(n).padStart(2, "0");
  const ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//JEnglish//VI","BEGIN:VEVENT","UID:jenglish-2027@jenglish.app",
    `DTSTART:20270101T${pad(hh)}${pad(mm)}00`, `DTEND:20270101T${pad(end.getHours())}${pad(end.getMinutes())}00`, "RRULE:FREQ=DAILY;COUNT=365",
    "SUMMARY:JEnglish – học tiếng Anh 90 phút", "DESCRIPTION:Mở JEnglish và làm các việc trong mục Hôm nay.",
    "BEGIN:VALARM","TRIGGER:-PT10M","ACTION:DISPLAY","DESCRIPTION:Sắp đến giờ học tiếng Anh","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
  saveFile("JEnglish-lich-hoc-2027.ics", "text/calendar", ics);
}

// ---------- Thống kê ----------
function vStats(){
  const days = [...Array(30)].map((_, k) => { const d = new Date(Date.now() - (29 - k) * DAY); return {d, xp: S.dayXp[dayStr(d)] || 0}; });
  const mx = Math.max(50, ...days.map(x => x.xp));
  const doneUnits = ALLUNITS.filter(u => unitDone(u.id)).length, words = Object.keys(S.srs).length, mastered = Object.values(S.srs).filter(r => r.b >= 4).length;
  const planDays = Object.keys(S.plan).filter(k => planMinutesDone(k) >= 90).length;
  return `<div class="grid4"><div class="card kpi"><b>${S.xp}</b><span>Tổng XP</span></div><div class="card kpi"><b>${streakNow()}</b><span>Ngày liên tiếp</span></div>
    <div class="card kpi"><b>${words}</b><span>Từ đã học (${mastered} nhớ lâu)</span></div><div class="card kpi"><b>${doneUnits}/${ALLUNITS.length}</b><span>Bài hoàn thành</span></div></div>
    <div class="card"><b>XP 30 ngày gần nhất</b><div class="chart">${days.map(x => `<div class="col" title="${x.d.getDate()}/${x.d.getMonth() + 1}: ${x.xp} XP"><i style="height:${Math.round(x.xp / mx * 100)}%"></i><small>${x.d.getDate()}</small></div>`).join("")}</div></div>
    <div class="card"><b>Theo từng phần</b>${[["Lộ trình A1–C1", UNITS], ...XTRACKS.map(t => [t.name, t.units])].map(([n, us]) => `<div style="margin-top:10px"><small>${esc(n)} – ${pctDone(us)}%</small><div class="bar"><i style="width:${pctDone(us)}%"></i></div></div>`).join("")}
    <p class="muted" style="margin-bottom:0">Số ngày hoàn thành đủ 90 phút theo lịch: <b>${planDays}</b></p></div>`;
}

// ---------- Luyện nói: trung tâm ----------
function vSpeakHub(){
  return `<div class="card hero"><h2 style="margin:0">🎙️ Luyện nói</h2><p class="muted" style="margin:4px 0 0">${PAD ? "Mẹo: trong ô nhập, bấm biểu tượng micro trên bàn phím để nói thay vì gõ." : "Mẹo: trên Windows, nhấn <b>Win + H</b> trong ô nhập để nói thay vì gõ – Windows sẽ chuyển giọng nói thành chữ."}</p></div>
  <div class="card"><div class="review-banner"><div><b>💬 Nói chuyện với Claude – không tốn thêm phí</b><br><span class="muted">Chọn chủ đề, JEnglish mở Claude với đề bài soạn sẵn. Bật chế độ giọng nói trong app Claude để nói như với giáo viên thật. Dùng hạn mức gói Claude của bạn.</span></div>
    <button data-act="nav" data-v="claude">Chọn chủ đề</button></div>
    ${S.settings.apiKey ? `<div class="row" style="margin-top:8px"><button class="ghost small" data-act="chat">🤖 Trò chuyện ngay trong app (API key)</button></div>` : ""}</div>
  <div class="card"><div class="review-banner"><div><b>🎯 Lộ trình luyện nói 52 tuần – máy chấm điểm</b><br><span class="muted">Tuần ${spkCurrent() + 1}: ${esc(SPEAK_PATH[spkCurrent()][1])}. Nói từng câu, sai nhiều phải nói lại, thành thạo thì mở khóa đoạn dài. Miễn phí, chạy trên máy.</span></div><button data-act="nav" data-v="spkpath">Vào học</button></div></div>
  <h3>Hội thoại nhập vai (offline)</h3><div class="units">${RP.map(r => `<button class="unit" data-act="role" data-id="${r.id}"><small>${r.lv} ${S.scores["RP-" + r.id] ? "✅" : ""}</small><b>${esc(r.t)}</b><small>${esc(r.scene)}</small></button>`).join("")}</div>
  <h3>Luyện thi</h3><div class="units"><button class="unit" data-act="start" data-k="speak" data-id="IELTS-6"><small>IELTS</small><b>Speaking Part 1–3</b><small>Câu hỏi theo đề, bấm giờ, ghi âm, bài mẫu</small></button>
  <button class="unit" data-act="start" data-k="write" data-id="IELTS-5"><small>IELTS</small><b>Writing Task 2</b><small>Đếm giờ, đếm từ, checklist tự chấm</small></button></div>`;
}

// ---------- Hội thoại nhập vai ----------
let ROLE = null;
function startRole(id){ ROLE = {r: RP.find(x => x.id === id), i: 0, log: [], score: 0, users: 0, showText: false}; go({name:"role"}); roleAdvance(); }
function roleAdvance(){
  const r = ROLE.r;
  while (ROLE.i < r.lines.length && r.lines[ROLE.i].who === "P") { ROLE.log.push({who:"P", text: r.lines[ROLE.i].text}); ROLE.i++; }
  render();
  const lastP = ROLE.log.filter(x => x.who === "P").slice(-1)[0];
  if (lastP && ROLE.log[ROLE.log.length - 1].who === "P") speak(lastP.text);
  if (ROLE.i >= r.lines.length) finishRole();
}
function roleCheck(){
  const el = document.getElementById("rans"); if (!el || !el.value.trim()) return;
  const line = ROLE.r.lines[ROLE.i], said = norm(el.value);
  const hit = line.kw.filter(k => said.includes(norm(k)));
  const ok = !line.kw.length || hit.length >= 1;
  ROLE.users++; if (ok) { ROLE.score++; addXp(10); }
  ROLE.log.push({who:"U", text: el.value, ok, model: line.text});
  ROLE.i++; roleAdvance();
}
function finishRole(){
  const pct = Math.round(ROLE.score / Math.max(1, ROLE.users) * 100);
  S.scores["RP-" + ROLE.r.id] = {best: Math.max(pct, (S.scores["RP-" + ROLE.r.id] || {}).best || 0)}; save();
  planAuto(g => g.act === "role" && g.id === ROLE.r.id);
  ROLE.done = pct; render();
}
function vRole(){
  const r = ROLE.r, line = r.lines[ROLE.i];
  let h = `<button class="back" data-act="nav" data-v="speakhub">← Luyện nói</button><div class="card"><span class="muted">${r.lv} · Hội thoại nhập vai</span><h2 style="margin:2px 0">${esc(r.t)}</h2><p class="muted" style="margin:0">${esc(r.scene)}</p></div><div class="card chatbox">`;
  ROLE.log.forEach(m => {
    if (m.who === "P") h += `<div class="msg ai"><div class="bubble">${ROLE.showText || ROLE.done != null ? esc(m.text) : "<i>🔊 (nghe – bấm Hiện chữ nếu cần)</i>"} ${sayBtn(m.text)}</div></div>`;
    else h += `<div class="msg me"><div class="bubble">${esc(m.text)}</div><div class="fbline ${m.ok ? "ok" : "bad"}">${m.ok ? "✅ Tốt!" : "💡 Thử nói như sau:"} <i>${esc(m.model)}</i> ${sayBtn(m.model)}</div></div>`;
  });
  h += `</div>`;
  if (ROLE.done != null) h += `<div class="card result"><div class="score">${ROLE.done}%</div><p>Bạn đã hoàn thành hội thoại! Hãy làm lại và cố nói không nhìn chữ.</p><div class="row"><button class="ghost" data-act="role" data-id="${r.id}">Làm lại</button><button class="ghost" data-act="claude-role" data-id="${r.id}">💬 Nói tự do với Claude</button><button class="ghost" data-act="nav" data-v="speakhub">Hội thoại khác</button>${finBtn({kind:"role", id: r.id})}</div></div>`;
  else if (line) h += `<div class="card"><div class="muted">Đến lượt bạn: <b>${esc(line.hint)}</b></div>
    <input type="text" id="rans" autocomplete="off" placeholder="Gõ câu trả lời, ${PAD ? "hoặc bấm 🎤 trên bàn phím để nói…" : "hoặc nhấn Win + H để nói…"}" autofocus>
    <div class="row"><button class="ghost small" data-act="role-text">${ROLE.showText ? "Ẩn" : "Hiện"} chữ</button><button class="ghost small" data-act="role-hint">Xem câu mẫu</button>${SR ? `<button class="ghost small" data-act="mic" data-target="rans">🎤 Nói</button>` : ""}<button data-act="role-send">Gửi (Enter)</button></div>
    ${ROLE.hint ? `<p class="muted">Câu mẫu: <i>${esc(line.text)}</i> ${sayBtn(line.text)}</p>` : ""}</div>`;
  return h;
}

// ---------- Trò chuyện với AI ----------
const AI_MODELS = [["claude-opus-5-6","Claude Opus 5.6 – tốt nhất (mặc định)"],["claude-haiku-5-5","Claude Haiku 5.5 – rẻ hơn nhiều, nhanh"]];
const CHAT_TOPICS = ["Tự giới thiệu bản thân","Sở thích và thời gian rảnh","Công việc / việc học","Du lịch","Ẩm thực Việt Nam","Công nghệ trong cuộc sống","Luyện IELTS Speaking Part 1","Phỏng vấn xin việc","Chủ đề tự do"];
let CHAT = null;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
function chatSystem(){
  const lv = CEFR[Math.max(0, curCefr() + 1)] || "B1";
  return `You are Jenny, a warm, patient English conversation partner inside JEnglish, a study app for Vietnamese learners of English.
The learner's level is about CEFR ${lv}. Conversation topic: ${CHAT.topic}.
How to reply:
- Write in English, in 1 to 3 short sentences that suit a ${lv} learner, then ask one follow-up question so the learner keeps talking.
- If the learner's last message contains grammar, vocabulary or naturalness mistakes, end with one separate line that starts with "💡 " and gives the corrected sentence followed by a very short explanation in Vietnamese. If there are no mistakes, leave that line out.
- If the learner writes in Vietnamese, show them how to say it in English, then continue.
- For the IELTS topic, act as an IELTS examiner asking Part 1 questions, and after each answer give one short tip in Vietnamese on the "💡" line.
- Stay friendly and encouraging. Keep the conversation on everyday, study and work topics.`;
}
function startChat(topic){ CHAT = {topic: topic || null, msgs: [], busy: false, err: ""}; go({name:"chat"}); if (topic) chatSend(true); }
async function chatSend(kickoff){
  if (CHAT.busy) return;
  if (!kickoff) { const el = document.getElementById("cin"); if (!el || !el.value.trim()) return; CHAT.msgs.push({role:"user", content: el.value.trim()}); }
  else CHAT.msgs.push({role:"user", content:"(Start the conversation: greet me briefly and ask your first question about the topic.)", hidden: true});
  CHAT.busy = true; CHAT.err = ""; render();
  try {
    if (!window.Anthropic) throw new Error("no-sdk");
    const client = new window.Anthropic({apiKey: S.settings.apiKey, dangerouslyAllowBrowser: true});
    const model = S.settings.aiModel || AI_MODELS[0][0];
    const req = {model, max_tokens: 1024, output_config: {effort: "low"}, system: chatSystem(), messages: CHAT.msgs.map(m => ({role: m.role, content: m.content}))};
    const res = model.startsWith("claude-haiku")
      ? await client.messages.create(req)
      : await client.beta.messages.create({...req, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default"});
    if (res.stop_reason === "refusal") throw new Error("refusal");
    const text = res.content.filter(b => b.type === "text").map(b => b.text).join("\n").trim();
    CHAT.msgs.push({role:"assistant", content: text});
    speak(text.split("\n").filter(l => !l.trim().startsWith("💡")).join(" "));
    if (CHAT.msgs.filter(m => m.role === "user" && !m.hidden).length >= 6) planAuto(g => g.act === "chat");
    addXp(kickoff ? 0 : 5);
  } catch (e) {
    const A = window.Anthropic;
    CHAT.err = e.message === "no-sdk" ? "Không tải được thư viện AI." : e.message === "refusal" ? "AI từ chối trả lời câu này. Hãy thử nói khác đi."
      : A && e instanceof A.AuthenticationError ? "API key không đúng hoặc đã bị thu hồi. Kiểm tra lại trong Cài đặt."
      : A && e instanceof A.PermissionDeniedError ? "API key không có quyền dùng model này. Thử chọn model khác trong Cài đặt."
      : A && e instanceof A.RateLimitError ? "Đang gửi quá nhanh hoặc hết hạn mức. Chờ một chút rồi thử lại."
      : A && e instanceof A.APIConnectionError ? "Không kết nối được. Trò chuyện với AI cần có mạng."
      : A && e instanceof A.APIError ? "Lỗi từ máy chủ AI (" + e.status + "). Thử lại sau."
      : "Có lỗi xảy ra: " + e.message;
    if (CHAT.msgs.length && CHAT.msgs[CHAT.msgs.length - 1].role === "user" && CHAT.msgs[CHAT.msgs.length - 1].hidden) CHAT.msgs.pop();
  }
  CHAT.busy = false; render();
  const box = $app.querySelector(".chatbox"); if (box) box.scrollTop = box.scrollHeight;
}
function vChat(){
  if (!CHAT.topic) return `<button class="back" data-act="nav" data-v="speakhub">← Luyện nói</button><div class="card"><h2 style="margin-top:0">🤖 Chọn chủ đề trò chuyện</h2><div class="units">${CHAT_TOPICS.map(t => `<button class="unit" data-act="chat-topic" data-t="${esc(t)}"><b>${esc(t)}</b></button>`).join("")}</div></div>`;
  let h = `<button class="back" data-act="nav" data-v="speakhub">← Luyện nói</button><div class="card"><b>🤖 Jenny</b> <span class="muted">· ${esc(CHAT.topic)} · ${esc((AI_MODELS.find(m => m[0] === (S.settings.aiModel || AI_MODELS[0][0])) || AI_MODELS[0])[1])}</span></div><div class="card chatbox">`;
  CHAT.msgs.filter(m => !m.hidden).forEach(m => {
    if (m.role === "assistant") { const ls = m.content.split("\n"); const main = ls.filter(l => !l.trim().startsWith("💡")).join("\n"), tip = ls.filter(l => l.trim().startsWith("💡")).join("\n");
      h += `<div class="msg ai"><div class="bubble">${esc(main)} ${sayBtn(main)}</div>${tip ? `<div class="fbline tip2">${esc(tip)}</div>` : ""}</div>`; }
    else h += `<div class="msg me"><div class="bubble">${esc(m.content)}</div></div>`;
  });
  if (CHAT.busy) h += `<div class="msg ai"><div class="bubble muted">Jenny đang trả lời…</div></div>`;
  h += `</div>${CHAT.err ? `<div class="warn">${esc(CHAT.err)}</div>` : ""}<div class="card"><input type="text" id="cin" autocomplete="off" placeholder="Gõ câu trả lời, ${PAD ? "hoặc bấm 🎤 trên bàn phím để nói…" : "hoặc nhấn Win + H để nói…"}" ${CHAT.busy ? "disabled" : "autofocus"}>
  <div class="row">${SR ? `<button class="ghost small" data-act="mic" data-target="cin">🎤 Nói</button>` : ""}<button class="ghost small" data-act="chat-new">Chủ đề khác</button><button data-act="chat-send" ${CHAT.busy ? "disabled" : ""}>Gửi (Enter)</button></div></div>`;
  return h;
}
function micTo(id){
  if (!SR) return; const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false;
  rec.onresult = e => { const el = document.getElementById(id); if (el) el.value = (el.value ? el.value + " " : "") + e.results[0][0].transcript; };
  rec.onerror = () => {}; rec.start();
}

// ---------- Tự cập nhật (chỉ bản .exe) ----------
let UPDATE = null;
async function checkUpdate(manual){
  if (typeof window.jeCheckUpdate !== "function") { if (manual) { UPDATE = {msg:"Tự cập nhật chỉ có ở app trên Windows và Android."}; render(); } return; }
  try { const r = JSON.parse(await window.jeCheckUpdate()); UPDATE = r; if (manual && !r.hasUpdate) UPDATE.msg = r.error ? "Không kiểm tra được: " + r.error : "Bạn đang dùng bản mới nhất (v" + APP_VERSION + ")."; }
  catch (e) { if (manual) UPDATE = {msg:"Không kiểm tra được cập nhật."}; }
  if (manual) render(); else if (UPDATE && UPDATE.hasUpdate) syncPaint();
}
async function doUpdate(){
  if (!UPDATE || !UPDATE.hasUpdate) return;
  UPDATE.msg = UPDATE.needApk ? "Đang mở trang tải APK mới…" : "Đang tải bản mới… app sẽ tự khởi động lại."; UPDATE.hasUpdate = false; render();
  try { const r = await window.jeApplyUpdate(); if (r && r !== "ok") { UPDATE.msg = "Cập nhật lỗi: " + r; render(); } }
  catch (e) { UPDATE.msg = "Cập nhật lỗi: " + e; render(); }
}


// ---------- Luyện nói với Claude (dùng gói Claude của người dùng, không cần API key) ----------
const CLAUDE_TIP = "Mẹo: trong app Claude trên điện thoại hoặc máy tính, bấm biểu tượng giọng nói để nói chuyện bằng giọng. Cách này dùng hạn mức gói Claude bạn đang có, không phát sinh thêm phí.";
function claudeLevel(){ return CEFR[Math.max(0, curCefr() + 1)] || "B1"; }
function claudeRules(lv){
  return `Rules for you:
- Speak English only, in 1 to 3 short sentences that suit a CEFR ${lv} learner, then ask me one follow-up question so I keep talking.
- When my answer has a grammar, vocabulary or pronunciation-related mistake, add one short line starting with "Correction:" with the natural sentence, and explain it in Vietnamese in a few words.
- If I say something in Vietnamese, tell me how to say it in English, then continue.
- After about 10 of my answers, give me a short feedback summary: 3 strengths, 3 things to improve (in Vietnamese), and 5 useful phrases from our talk.
- Keep it friendly and encouraging. Start now with a short greeting and your first question.`;
}
function claudePrompt(topic){
  const lv = claudeLevel();
  const role = /IELTS/.test(topic) ? "an IELTS Speaking examiner. Run a realistic Part 1, then Part 2 (give me a cue card and 1 minute to prepare), then Part 3. At the end, estimate my band for Fluency, Vocabulary, Grammar and Pronunciation"
    : /Phỏng vấn/.test(topic) ? "a friendly HR manager interviewing me for a job I choose at the start"
    : "Jenny, my English speaking partner and tutor";
  return `I'm a Vietnamese learner of English, around CEFR ${lv}. I want to practise speaking. Please act as ${role}.
Topic: ${topic}.
${claudeRules(lv)}`;
}
function claudeRolePrompt(r){
  const lv = claudeLevel();
  return `I'm a Vietnamese learner of English, around CEFR ${lv}. Let's do a speaking role-play.
Situation: ${r.t} – ${r.scene}
You play the other person in this situation; I play myself. Make it realistic but suitable for my level, and add one small surprise or problem halfway through.
${claudeRules(lv)}`;
}
function toast(msg){ let t = document.getElementById("je-toast"); if (!t) { t = document.createElement("div"); t.id = "je-toast"; t.className = "toast"; document.body.appendChild(t); } t.textContent = msg; t.classList.add("show"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("show"), 2200); }
function copyText(t){ if (window.jeCopy) { window.jeCopy(t); return toast("Đã sao chép đề bài"); } try { navigator.clipboard.writeText(t); toast("Đã sao chép đề bài"); } catch (e) {} }
function openClaude(text){
  copyText(text);
  const url = "https://claude.ai/new?q=" + encodeURIComponent(text);
  if (window.jeOpenURL) window.jeOpenURL(url); else window.open(url, "_blank");
  planAuto(g => g.act === "chat");
  VIEW.prompt = text; render();
}
function vClaude(){
  const topics = CHAT_TOPICS.concat(["Luyện IELTS Speaking Part 1–3 (thi thử)"]).filter(t => t !== "Luyện IELTS Speaking Part 1");
  let h = `<button class="back" data-act="nav" data-v="speakhub">← Luyện nói</button>
  <div class="card hero"><h2 style="margin:0">💬 Nói chuyện với Claude</h2><p class="muted" style="margin:6px 0 0">Bấm một chủ đề: JEnglish mở Claude với đề bài soạn sẵn theo trình độ ${claudeLevel()} của bạn (đề bài cũng được sao chép, nếu cần thì dán vào ô chat). ${CLAUDE_TIP}</p></div>
  <h3>Trò chuyện theo chủ đề</h3><div class="units">${topics.map(t => `<button class="unit" data-act="claude-topic" data-t="${esc(t)}"><b>${esc(t)}</b><small>Mở Claude ↗</small></button>`).join("")}</div>
  <h3>Nhập vai tự do</h3><div class="units">${RP.map(r => `<button class="unit" data-act="claude-role" data-id="${r.id}"><small>${r.lv}</small><b>${esc(r.t)}</b><small>Mở Claude ↗</small></button>`).join("")}</div>`;
  if (VIEW.prompt) h += `<div class="card"><b>Đề bài vừa gửi</b><p class="muted" style="margin:4px 0">Nếu Claude chưa hiện đề bài, dán vào ô chat hoặc sao chép lại:</p><textarea id="cprompt" rows="7" readonly>${esc(VIEW.prompt)}</textarea><div class="row"><button class="ghost small" data-act="claude-copy">Sao chép lại</button>${finBtn({kind:"chat"}, "✅ Đã nói xong")}</div></div>`;
  return h;
}
// ---------- Luyện nói có chấm điểm: nhận giọng nói Whisper chạy ngay trên máy (miễn phí) ----------
const TJS_VER = "4.3.2";
const STT_MODELS = [["onnx-community/whisper-base.en", "Chính xác hơn (tải ~80 MB một lần)"], ["onnx-community/whisper-tiny.en", "Nhẹ và nhanh (tải ~40 MB một lần)"]];
const STT_DEF = STT_MODELS[PAD ? 1 : 0][0]; // máy tính bảng yếu hơn: mặc định dùng mô hình nhẹ
const STT = {pipe: null, model: null, loading: null, pct: 0, err: ""};
const SPK_PASS = 70, SPK_GOOD = 85, SPK_MASTER = 80, SPK_SKIP_AFTER = 5;
async function sttLoad(){
  const model = S.settings.sttModel || STT_DEF;
  if (STT.pipe && STT.model === model) return STT.pipe;
  if (STT.loading) return STT.loading;
  STT.err = ""; STT.pct = 0;
  STT.loading = (async () => {
    const base = window.JE_ASSET_BASE;
    const T = await import((base || "https://cdn.jsdelivr.net") + "/npm/@huggingface/transformers@" + TJS_VER + "/dist/transformers.min.js");
    T.env.allowLocalModels = false;
    if (base) {
      T.env.remoteHost = base + "/hf/"; T.env.useBrowserCache = false;
      const ow = T.env.backends.onnx.wasm, wp = ow.wasmPaths, swap = u => typeof u === "string" ? u.replace("https://cdn.jsdelivr.net", base) : u;
      if (typeof wp === "string") ow.wasmPaths = swap(wp);
      else if (wp && typeof wp === "object") ow.wasmPaths = {...wp, mjs: swap(wp.mjs), wasm: swap(wp.wasm)};
    }
    const files = {};
    const pipe = await T.pipeline("automatic-speech-recognition", model, {dtype: "q8", device: "wasm", progress_callback: p => {
      if (p.status === "progress" && p.total) {
        files[p.file] = [p.loaded, p.total]; const v = Object.values(files);
        STT.pct = Math.round(v.reduce((a, x) => a + x[0], 0) / v.reduce((a, x) => a + x[1], 0) * 100);
        const el = document.getElementById("stt-pct"); if (el) el.textContent = STT.pct + "%";
      }
    }});
    STT.pipe = pipe; STT.model = model; return pipe;
  })();
  try { return await STT.loading; }
  catch (e) { STT.err = "Không tải được bộ nhận giọng nói. Lần đầu dùng cần có mạng để tải về (sau đó dùng offline). Chi tiết: " + (e && e.message || e); throw e; }
  finally { STT.loading = null; }
}
async function sttTranscribe(blob){
  const ctx = new (window.AudioContext || window.webkitAudioContext)({sampleRate: 16000});
  const ab = await ctx.decodeAudioData(await blob.arrayBuffer()); ctx.close();
  const audio = ab.getChannelData(0);
  let sum = 0; for (let k = 0; k < audio.length; k += 4) sum += audio[k] * audio[k];
  if (audio.length < 8000 || Math.sqrt(sum / (audio.length / 4)) < 0.004) return {text: "", silent: true};
  const pipe = await sttLoad();
  const out = await pipe(audio, audio.length > 16000 * 28 ? {chunk_length_s: 30, stride_length_s: 5} : {});
  return {text: (out && out.text || "").trim()};
}

// --- So khớp câu nói với câu mẫu ---
const NUM_ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const NUM_TENS = ",,twenty thirty forty fifty sixty seventy eighty ninety".split(",").join(" ").split(" ");
function numWords(n){
  if (n < 20) return [NUM_ONES[n]];
  if (n < 100) return [NUM_TENS[Math.floor(n / 10)]].concat(n % 10 ? [NUM_ONES[n % 10]] : []);
  if (n < 1000) return [NUM_ONES[Math.floor(n / 100)], "hundred"].concat(n % 100 ? numWords(n % 100) : []);
  if (n < 1000000) return numWords(Math.floor(n / 1000)).concat(["thousand"], n % 1000 ? numWords(n % 1000) : []);
  return String(n).split("");
}
const CONTR = [[/\bcan't\b/g, "can not"], [/\bcannot\b/g, "can not"], [/\bwon't\b/g, "will not"], [/\bshan't\b/g, "shall not"], [/n't\b/g, " not"], [/'re\b/g, " are"], [/\bi'm\b/g, "i am"], [/'ll\b/g, " will"], [/'ve\b/g, " have"], [/'d\b/g, " would"], [/\bokay\b/g, "ok"], [/\bgonna\b/g, "going to"], [/\bwanna\b/g, "want to"]];
function canonWord(w){
  return w.replace(/^(favo|colo|neighbo|behavio|flavo|hono|labo|humo|harbo|rumo|endeavo)ur/, "$1r").replace(/our(s?)$/, "or$1").replace(/is(e|es|ed|ing|ation)$/, "iz$1").replace(/tre$/, "ter").replace(/ll(ed|ing|er)$/, "l$1").replace(/ogue$/, "og");
}
function spkWords(s){
  let t = String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/(\d),(\d{3})/g, "$1$2").replace(/(\d+):(\d\d)/g, (m, h, mm) => h + (mm === "00" ? " o'clock" : " " + mm)).replace(/(\d+)%/g, "$1 percent");
  CONTR.forEach(([re, r]) => { t = t.replace(re, r); });
  t = t.replace(/[^a-z0-9' ]+/g, " ").replace(/(^|\s)'|'(\s|$)/g, " ");
  return t.split(/\s+/).filter(Boolean).flatMap(w => /^\d+$/.test(w) ? numWords(+w) : /^\d+(st|nd|rd|th)$/.test(w) ? [w] : [w]).map(w => ({raw: w, c: canonWord(w)}));
}
function lev(a, b){ const m = a.length, n = b.length; if (!m || !n) return m + n; let p = Array.from({length: n + 1}, (_, j) => j);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
function spkAlign(refText, hypText){
  // Từ hiển thị lấy theo câu mẫu gốc (giữ dấu câu), so khớp theo dạng đã chuẩn hóa.
  const disp = refText.split(/\s+/).filter(Boolean);
  const R = []; disp.forEach((tok, di) => spkWords(tok).forEach(w => R.push({...w, di})));
  const H = spkWords(hypText), m = R.length, n = H.length;
  const near = (a, b) => a.length >= 4 && lev(a, b) <= (a.length >= 7 ? 2 : 1);
  const D = Array.from({length: m + 1}, (_, i) => Array.from({length: n + 1}, (_, j) => i + j ? (i ? (j ? 0 : i) : j) : 0));
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
    const a = R[i - 1].c, b = H[j - 1].c, sc = a === b ? 0 : near(a, b) ? 0.5 : 1;
    D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + sc);
  }
  const st = new Array(m).fill("miss"), heard = new Array(m).fill(""); let extra = 0, i = m, j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0) { const a = R[i - 1].c, b = H[j - 1].c, sc = a === b ? 0 : near(a, b) ? 0.5 : 1;
      if (D[i][j] === D[i - 1][j - 1] + sc) { st[i - 1] = sc === 0 ? "ok" : sc === 0.5 ? "near" : "bad"; heard[i - 1] = H[j - 1].raw; i--; j--; continue; } }
    if (i > 0 && D[i][j] === D[i - 1][j] + 1) { st[i - 1] = "miss"; i--; continue; }
    extra++; j--;
  }
  const okN = st.filter(x => x === "ok").length, nearN = st.filter(x => x === "near").length;
  const score = m ? Math.max(0, Math.round(100 * (okN + 0.5 * nearN) / (m + 0.5 * extra))) : 0;
  // Gộp trạng thái về từng từ hiển thị (lấy trạng thái tệ nhất)
  const rank = {ok: 0, near: 1, bad: 2, miss: 3}, words = disp.map(t => ({t, s: "ok", heard: []}));
  R.forEach((w, k) => { const d = words[w.di]; if (rank[st[k]] > rank[d.s]) d.s = st[k]; if (heard[k]) d.heard.push(heard[k]); d.ref = (d.ref || []).concat(w.raw); });
  return {score, words, extra, tips: spkTips(words)};
}
function spkTips(words){
  const tips = new Set();
  words.filter(w => w.s !== "ok").forEach(w => {
    const r = (w.ref || []).join(" "), h = w.heard.join(" ");
    if (/^th/.test(r)) tips.add("Âm /θ/ /ð/ (th): đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi – đừng đọc thành t, d hay s.");
    const n0 = tips.size;
    if (/[^s]s$/.test(r) && (!h || h === r.slice(0, -1))) tips.add("Đừng bỏ âm cuối -s/-es: \"" + r + "\" phải nghe rõ /s/ hoặc /z/ ở cuối.");
    if (/ed$/.test(r) && (!h || r.startsWith(h))) tips.add("Đuôi -ed của \"" + r + "\" cần phát âm rõ (/t/, /d/ hoặc /ɪd/).");
    if (tips.size === n0 && h && r.length > h.length && r.startsWith(h)) tips.add("Bạn đang nuốt âm cuối của \"" + r + "\" – kết thúc từ dứt khoát.");
    if (/(^|\s)(v|w)/.test(r) && /(^|\s)(b|v|w)/.test(h) && h[0] !== r[0]) tips.add("Phân biệt /v/ (răng trên chạm môi dưới) và /w/ (tròn môi).");
    if (/l$|ll$/.test(r) && h && !/l$/.test(h)) tips.add("Âm /l/ cuối từ (như \"" + r + "\"): đầu lưỡi chạm sau răng trên.");
  });
  if (!tips.size && words.some(w => w.s !== "ok")) tips.add("Bấm vào từ màu đỏ để nghe lại, rồi nói chậm và rõ từng từ.");
  return [...tips].slice(0, 3);
}

// --- Trạng thái & dữ liệu tiến độ ---
const SPK_START = [0, 8, 18, 30, 42];
function spkStart(){ return SPK_START[S.place || 0] || 0; }
function spkWeekFor(planWeek){ return Math.min(51, spkStart() + planWeek); }
function spkBest(w, k){ return (S.spk || {})[w + "-" + k] || 0; }
function spkSetBest(w, k, sc){ S.spk = S.spk || {}; const key = w + "-" + k; if (sc > (S.spk[key] || 0)) S.spk[key] = sc; save(); }
function spkSentStats(w){ const b = SPEAK_PATH[w][2].map((_, k) => spkBest(w, k)); return {passed: b.filter(x => x >= SPK_PASS).length, avg: Math.round(b.reduce((a, x) => a + x, 0) / b.length)}; }
function spkMastered(w){ const s = spkSentStats(w); return s.passed === 8 && s.avg >= SPK_MASTER; }
function spkWeekDone(w){ return spkBest(w, "p") >= SPK_PASS; }
function spkCurrent(){ const t = new Date(); if (t >= P0) { const i = dayIdx(t); if (i <= 364) return spkWeekFor(Math.min(51, Math.floor(i / 7))); }
  for (let w = spkStart(); w < 52; w++) if (!spkWeekDone(w)) return w; return 51; }

let SPR = null; // {w, k, rec, stream, chunks, t0, timer, busy, res, url, tries, showVi, hideText}
function spkOpen(w, k){
  w = +w; if (k === undefined || k === null || k === "") { const s = SPEAK_PATH[w][2]; k = s.findIndex((_, x) => spkBest(w, x) < SPK_PASS); if (k < 0) k = spkMastered(w) && !spkWeekDone(w) ? "p" : 0; }
  if (k === "p" && !spkMastered(w)) k = 0;
  spkStopRec(true); SPR = {w, k: k === "p" ? "p" : +k, tries: 0, showVi: true, hideText: false};
  go({name: "spk"}); sttLoad().catch(() => render());
}
function spkText(){ const W = SPEAK_PATH[SPR.w]; return SPR.k === "p" ? W[3] : W[2][SPR.k].split("|")[0]; }
async function spkRecToggle(){
  if (SPR.rec) return spkStopRec();
  SPR.err = "";
  try {
    const st = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: true, noiseSuppression: true}});
    const r = new MediaRecorder(st), chunks = [];
    r.ondataavailable = e => chunks.push(e.data);
    r.onstop = () => { st.getTracks().forEach(t => t.stop()); clearInterval(SPR.timer); if (r.discard) return; spkGrade(new Blob(chunks, {type: r.mimeType})); };
    SPR.rec = r; SPR.t0 = Date.now(); SPR.res = null; r.start();
    const max = SPR.k === "p" ? 120 : 20;
    SPR.timer = setInterval(() => { const s = Math.floor((Date.now() - SPR.t0) / 1000); const el = document.getElementById("spk-t"); if (el) el.textContent = s + "s"; if (s >= max) spkStopRec(); }, 250);
    render();
  } catch (e) { SPR.err = "Không mở được micro. Hãy kiểm tra micro và cho phép ứng dụng dùng micro. (" + e.name + ")"; render(); }
}
function spkStopRec(discard){ if (!SPR || !SPR.rec) return; const r = SPR.rec; SPR.rec = null; r.discard = !!discard; try { r.stop(); } catch (e) {} if (!discard) { SPR.busy = true; render(); } }
async function spkGrade(blob){
  const me = SPR; me.busy = true; if (me.url) URL.revokeObjectURL(me.url); me.url = URL.createObjectURL(blob); render();
  try {
    const r = await sttTranscribe(blob);
    if (SPR !== me) return;
    if (r.silent || !r.text) { me.res = null; me.err = "Không nghe thấy giọng nói. Hãy nói to, rõ hơn và để micro gần miệng."; }
    else {
      const a = spkAlign(spkText(), r.text); a.heard = r.text; me.res = a; me.tries++;
      spkSetBest(me.w, me.k, a.score); addXp(a.score >= SPK_PASS ? (me.k === "p" ? 20 : 5) : 1);
      if (a.score >= SPK_PASS) {
        if (me.k === "p") planAuto(g => g.act === "spk" && +g.w === me.w);
        else if (spkSentStats(me.w).passed === 8) planAuto(g => g.act === "spk" && +g.w === me.w && g.k !== "p");
      }
    }
  } catch (e) { if (SPR === me) me.err = STT.err || ("Không chấm được: " + (e && e.message || e)); }
  if (SPR === me) { me.busy = false; render(); }
}
function spkNext(){ const w = SPR.w;
  if (SPR.k === "p") return go({name: "spkpath"});
  const nk = SPR.k + 1; if (nk < 8) { SPR = {w, k: nk, tries: 0, showVi: SPR.showVi, hideText: false}; render(); return; }
  if (spkMastered(w)) { SPR = {w, k: "p", tries: 0, showVi: true, hideText: false}; render(); return; }
  const k = SPEAK_PATH[w][2].findIndex((_, x) => spkBest(w, x) < SPK_PASS);
  SPR = {w, k: k < 0 ? 0 : k, tries: 0, showVi: SPR.showVi, hideText: false, note: k < 0 ? "Điểm trung bình các câu chưa đạt " + SPK_MASTER + "%. Nói lại câu điểm thấp để mở khóa đoạn dài." : "Còn câu chưa đạt – hãy nói lại để mở khóa đoạn dài."}; render();
}
function sttStatus(){
  if (STT.pipe) return "";
  if (STT.loading) return `<div class="note">⏳ Đang tải bộ nhận giọng nói lần đầu: <b id="stt-pct">${STT.pct}%</b>. Sau lần này app chấm điểm được cả khi không có mạng.</div>`;
  if (STT.err) return `<div class="warn">${esc(STT.err)} <button class="small ghost" data-act="stt-load">Thử lại</button></div>`;
  return "";
}
function vSpkPath(){
  const cur = spkCurrent(), lvs = ["A1","A2","B1","B2","C1"];
  let h = `<button class="back" data-act="nav" data-v="speakhub">← Luyện nói</button>
  <div class="card hero"><h2 style="margin:0">🎯 Lộ trình luyện nói 52 tuần</h2><p class="muted" style="margin:6px 0 0">Mỗi tuần 8 câu: nghe mẫu → nói → máy chấm từng từ. Dưới ${SPK_PASS}% phải nói lại. Khi cả 8 câu đạt và trung bình từ ${SPK_MASTER}% trở lên, bạn mở khóa <b>đoạn nói dài</b> của tuần. Bộ nhận giọng nói chạy ngay trên máy, miễn phí.</p>
  <div class="row" style="justify-content:flex-start;margin-top:10px"><button data-act="spk" data-w="${cur}">Tiếp tục: Tuần ${cur + 1} – ${esc(SPEAK_PATH[cur][1])}</button>${STT.pipe ? `<span class="muted">✅ Bộ nhận giọng nói đã sẵn sàng</span>` : `<button class="ghost" data-act="stt-load">Tải trước bộ nhận giọng nói</button>`}</div>${sttStatus()}</div>`;
  lvs.forEach(lv => {
    h += `<h3>${lv}</h3><div class="units">`;
    SPEAK_PATH.forEach((W, w) => { if (W[0] !== lv) return; const s = spkSentStats(w), done = spkWeekDone(w), m = spkMastered(w);
      h += `<button class="unit${w === cur ? " cur" : ""}" data-act="spk" data-w="${w}"><small>Tuần ${w + 1} ${done ? "✅" : m ? "🔓" : ""}</small><b>${esc(W[1])}</b><small>${s.passed}/8 câu · TB ${s.avg}% · Đoạn dài: ${done ? spkBest(w, "p") + "%" : m ? "đã mở" : "🔒"}</small><div class="bar"><i style="width:${(s.passed + (done ? 2 : 0)) * 10}%"></i></div></button>`; });
    h += `</div>`;
  });
  return h + `<p class="muted">Nguồn tham khảo để luyện thêm: BBC Learning English (Pronunciation), British Council LearnEnglish (Speaking), VOA Learning English, ELLLO. Chủ đề theo khung kỹ năng nói CEFR A1–C1; câu và đoạn văn do JEnglish tự biên soạn.</p>`;
}
function vSpk(){
  if (!SPR) return vSpkPath();
  const W = SPEAK_PATH[SPR.w], isP = SPR.k === "p", text = spkText(), vi = isP ? "" : W[2][SPR.k].split("|")[1], res = SPR.res, m = spkMastered(SPR.w);
  const dots = W[2].map((_, k) => { const b = spkBest(SPR.w, k); return `<button class="dot${k === SPR.k ? " on" : ""} ${b >= SPK_GOOD ? "g" : b >= SPK_PASS ? "y" : b ? "r" : ""}" data-act="spk" data-w="${SPR.w}" data-k="${k}" title="Câu ${k + 1}: ${b}%">${k + 1}</button>`; }).join("")
    + `<button class="dot wide${isP ? " on" : ""} ${spkWeekDone(SPR.w) ? "g" : ""}" data-act="spk" data-w="${SPR.w}" data-k="p" ${m ? "" : "disabled"} title="${m ? "Đoạn dài" : "Mở khóa khi 8 câu đạt và trung bình ≥ " + SPK_MASTER + "%"}">${m ? "📜 Đoạn dài" : "🔒 Đoạn dài"}</button>`;
  let h = `<button class="back" data-act="nav" data-v="spkpath">← Lộ trình luyện nói</button>
  <div class="card"><span class="muted">Tuần ${SPR.w + 1}/52 · ${W[0]} · ${esc(W[1])}</span><div class="dots">${dots}</div></div>${sttStatus()}`;
  if (SPR.note) h += `<div class="note">${esc(SPR.note)}</div>`;
  const body = res ? res.words.map(w => `<span class="sw ${w.s}" data-act="say" data-t="${esc(w.t.replace(/[^\w'’-]/g, ""))}" title="${w.s === "ok" ? "Đúng" : w.heard.length ? "Máy nghe thành: " + esc(w.heard.join(" ")) : "Máy không nghe thấy từ này"}">${esc(w.t)}</span>`).join(" ")
    : (SPR.hideText ? `<span class="muted">(Đã ẩn chữ – nói theo trí nhớ)</span>` : esc(text));
  h += `<div class="card spkcard"><div class="muted">${isP ? "📜 Đoạn nói dài – đọc liền mạch, tự nhiên" : "Câu " + (SPR.k + 1) + "/8 – nghe mẫu rồi nói lại"}</div>
    <div class="spktext${isP ? " long" : ""}">${body}</div>
    ${vi && SPR.showVi ? `<div class="muted">${esc(vi)}</div>` : ""}
    <div class="row"><button class="ghost small" data-act="say" data-t="${esc(text)}">🔊 Nghe mẫu</button><button class="ghost small" data-act="sayslow" data-t="${esc(text)}">🐢 Chậm</button>
    ${isP ? `<button class="ghost small" data-act="spk-hide">${SPR.hideText ? "Hiện chữ" : "Ẩn chữ (nói theo trí nhớ)"}</button>` : `<button class="ghost small" data-act="spk-vi">${SPR.showVi ? "Ẩn" : "Hiện"} nghĩa</button>`}</div>
    <div class="row">${SPR.busy ? `<button disabled>⏳ Đang chấm…</button>` : `<button class="${SPR.rec ? "recon" : ""}" data-act="spk-rec">${SPR.rec ? `⏹ Dừng (<span id="spk-t">0s</span>)` : res ? "🎙️ Nói lại" : "🎙️ Bấm để nói"}</button>`}</div>
    ${SPR.err ? `<div class="warn">${esc(SPR.err)}</div>` : ""}</div>`;
  if (res && !SPR.busy) {
    const lvl = res.score >= SPK_GOOD ? ["ok", "Xuất sắc!"] : res.score >= SPK_PASS ? ["mid", "Đạt – nói lại để đạt từ " + SPK_GOOD + "% nhé"] : ["bad", "Sai nhiều – hãy nghe mẫu và nói lại"];
    const canNext = res.score >= SPK_PASS || SPR.tries >= SPK_SKIP_AFTER;
    h += `<div class="card result spkres ${lvl[0]}"><div class="score">${res.score}%</div><b>${lvl[1]}</b>
      <p class="muted" style="margin:6px 0">Máy nghe được: “${esc(res.heard)}”</p>
      <div class="legend"><span class="sw ok">đúng</span> <span class="sw near">gần đúng</span> <span class="sw bad">sai</span> <span class="sw miss">thiếu</span> · bấm vào từ để nghe</div>
      ${res.tips.length ? `<ul class="tips">${res.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
      ${SPR.url ? `<audio controls src="${SPR.url}" style="width:100%;margin-top:8px"></audio>` : ""}
      <div class="row"><button class="ghost" data-act="spk-rec">🎙️ Nói lại</button>${canNext ? `<button data-act="spk-next">${res.score >= SPK_PASS ? (isP ? "Xong tuần này ✓" : "Câu tiếp →") : "Bỏ qua câu này"}</button>` : `<button disabled title="Cần đạt ${SPK_PASS}%">Câu tiếp 🔒 (cần ${SPK_PASS}%)</button>`}</div>
      ${!canNext ? `<p class="muted">Lần thử ${SPR.tries}/${SPK_SKIP_AFTER} – sau ${SPK_SKIP_AFTER} lần có thể bỏ qua.</p>` : ""}</div>`;
  }
  if (isP ? spkBest(SPR.w, "p") : W[2].some((_, k) => spkBest(SPR.w, k))) h += `<div class="row">${finBtn({kind:"spk", w: SPR.w, k: isP ? "p" : "s"}, "✅ Hoàn thành buổi luyện nói")}</div>`;
  return h;
}

// ---------- Dò từ vựng: Việt → Anh rồi Anh → Việt, sai 1 từ là làm lại, luôn xáo trộn ----------
let DR = null; // {u, phase: "en"|"vi", order, checked, res, rounds, fromLearn, learnMsg}
// "hoà" = "hòa", "khoẻ" = "khỏe", "tuỳ" = "tùy": hai kiểu bỏ dấu đều đúng
const TONE = {}; [["oa","òóỏõọ","àáảãạ","a"],["oe","òóỏõọ","èéẻẽẹ","e"],["uy","ùúủũụ","ỳýỷỹỵ","y"]].forEach(([v, a, b, e]) => [...a].forEach((c, i) => { TONE[v[0] + b[i]] = c + e; }));
const TONE_RE = new RegExp("(" + Object.keys(TONE).join("|") + ")(?!\\p{L})", "gu");
const drNfc = s => String(s || "").normalize("NFC").toLowerCase().replace(TONE_RE, x => TONE[x]).replace(/[’‘`]/g, "'").replace(/\s+/g, " ").trim();
const drNoMark = s => drNfc(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
const drClean = s => drNfc(s).replace(/^(to|a|an|the)\s+/, "").replace(/[.!?]+$/, "").trim();
function drMeanings(vi){ return String(vi).replace(/\([^)]*\)/g, " ").split(/[,;/]| hoặc /).map(x => drNfc(x).replace(/[.!?]+$/, "")).filter(Boolean); }
function drCheckOne(w, phase, ans){
  const a = drNfc(ans);
  if (!a) return {ok: false, empty: true};
  if (phase === "en") {
    const targets = [w.en].concat(String(w.en).split("/")).map(drClean);
    const ok = targets.includes(drClean(a));
    return {ok, nearMark: false};
  }
  const ms = drMeanings(w.vi), aa = a.replace(/[.!?]+$/, "");
  if (ms.includes(aa) || drNfc(w.vi) === aa) return {ok: true};
  return {ok: false, noMark: ms.some(m => drNoMark(m) === drNoMark(aa))};
}
function drFocus(){ setTimeout(() => { const c = document.getElementById("vocab"); if (c) c.scrollIntoView({block: "start"}); const f = $app.querySelector("input[data-dr]"); if (f) f.focus({preventScroll: true}); }, 30); }
function startDrill(u, fromLearn, learnMsg){
  const half = (S.scores[u.id] || {}).drEn && !learned(u.id); // bước 1 đã đúng hết từ lần trước
  const d = {u, phase: half ? "vi" : "en", order: shuffle(u.words.map((_, i) => i)), checked: false, res: null, rounds: {en: 1, vi: 1}, fromLearn: !!fromLearn, learnMsg};
  if (VIEW.name !== "unit" || VIEW.id !== u.id) go({name: "unit", id: u.id});
  DR = d; render(); drFocus();
}
function drCheck(){
  const ins = [...$app.querySelectorAll("input[data-dr]")];
  DR.res = ins.map(el => ({i: +el.dataset.dr, a: el.value, ...drCheckOne(DR.u.words[+el.dataset.dr], DR.phase, el.value)}));
  DR.checked = true;
  const wrong = DR.res.filter(r => !r.ok).length;
  if (!wrong) {
    addXp(10);
    if (DR.phase === "vi") setBest(DR.u.id, "learn", drPct()); // ghi nhận ngay, không đợi bấm nút cuối
    else { S.scores[DR.u.id] = S.scores[DR.u.id] || {}; S.scores[DR.u.id].drEn = 1; save(); }
  } else DR.res.filter(r => !r.ok).forEach(r => srsAdd(DR.u.words[r.i].en));
  render(); const c = document.getElementById("vocab"); if (c) c.scrollIntoView({block: "start"});
}
const drTries = () => DR.rounds.en + DR.rounds.vi - 2, drPct = () => Math.max(PASS, 100 - drTries() * 5);
function drReset(){ DR.order = shuffle(DR.order.slice()); DR.checked = false; DR.res = null; DR.rounds[DR.phase]++; render(); drFocus(); }
function drNext(){
  if (DR.phase === "en") { DR.phase = "vi"; DR.order = shuffle(DR.order.slice()); DR.checked = false; DR.res = null; render(); drFocus(); return; }
  const u = DR.u, tries = drTries(), pct = drPct();
  VIEW = {name: "result", pct, title: "Học từ mới + Dò từ", msg: `Bạn đã dò đúng 100% cả hai chiều (${u.words.length} từ)${tries ? ` sau ${tries} lần làm lại` : " ngay lần đầu"}. ${DR.learnMsg || ""}`, back: u.id, redo: "learn"};
  DR = null; render();
}
function drBody(){
  const u = DR.u, isEn = DR.phase === "en", wrong = DR.res ? DR.res.filter(r => !r.ok).length : 0, total = u.words.length;
  let h = `<div class="drhead"><h3 style="margin:0">✍️ Dò từ vựng · ${isEn ? "Bước 1/2: nghĩa tiếng Việt → gõ tiếng Anh" : "Bước 2/2: tiếng Anh → gõ nghĩa tiếng Việt"}</h3>
  <button class="ghost small" data-act="dr-quit">✕ Thoát dò</button></div>
  <p class="muted" style="margin:4px 0 10px">Thứ tự luôn xáo trộn. Sai dù 1 từ là phải làm lại cả lượt. Lượt ${DR.rounds[DR.phase]}.${isEn ? "" : " Nhiều nghĩa thì ghi 1 nghĩa đúng, gõ đủ dấu."}</p>`;
  if (!learned(u.id) && !DR.checked) h += `<div class="note">${(S.scores[u.id] || {}).cards ? "✅ Đã xong phần thẻ. " : ""}${isEn ? "Dò đúng cả 2 bước" : "✅ Đã xong bước 1. Dò đúng bước này"} là phần <b>Học từ mới</b> được tính hoàn thành. Thoát giữa chừng, app vẫn nhớ bước đã xong. <button class="small ghost" data-act="cards" data-id="${u.id}">Xem lại thẻ</button></div>`;
  if (DR.checked) h += wrong
    ? `<div class="warn drsum"><b>Sai ${wrong}/${total} từ.</b> Xem đáp án rồi bấm <b>Làm lại</b> – thứ tự sẽ xáo trộn lại.</div>`
    : `<div class="note drsum"><b>Đúng 100%! 🎉</b> ${isEn ? "Tiếp theo: đảo chiều, gõ nghĩa tiếng Việt." : "Phần Học từ mới đã được ghi nhận hoàn thành."}</div>`;
  h += `<table class="words drill">`;
  DR.order.forEach((wi, n) => {
    const w = u.words[wi], r = DR.res && DR.res.find(x => x.i === wi);
    const prompt = isEn ? `<b>${esc(w.vi)}</b>${w.ex && r && !r.ok ? `` : ``}` : `${sayBtn(w.en)} <b>${esc(w.en)}</b><br><small class="muted">${esc(w.ipa || "")}</small>`;
    const answer = isEn ? w.en : w.vi;
    h += `<tr class="${r ? (r.ok ? "dok" : "dbad") : ""}"><td class="dn">${n + 1}</td><td class="dp">${prompt}</td><td>
      <input type="text" data-dr="${wi}" autocomplete="off" spellcheck="false" value="${r ? esc(r.a) : ""}" ${DR.checked ? "readonly" : ""}>
      ${r ? `<div class="dfix${r.ok ? " okc" : ""}"><span class="dmark">${r.ok ? "✓" : "✗"}</span>${sayBtn(w.en)}${r.ok ? "" : `<span>Đáp án: <b>${esc(answer)}</b>${r.noMark ? " <i>(thiếu/sai dấu)</i>" : ""}</span>`}</div>` : ""}</td></tr>`;
  });
  h += `</table><div class="row">`;
  if (!DR.checked) h += `<button data-act="dr-check">Kiểm tra (Enter ở ô cuối)</button>`;
  else if (wrong) h += `<button data-act="dr-reset">↻ Làm lại (xáo trộn)</button>`;
  else h += `<button data-act="dr-next">${isEn ? "Đảo chiều: Anh → Việt →" : "✅ Hoàn thành"}</button>`;
  return h + `</div>`;
}

function applyTheme(){ const t = S.settings.theme; if (t === "light" || t === "dark") document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; if (window.jeTheme) window.jeTheme(t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches); }
applyTheme();
window.JE_DEBUG = {S: () => S, set: f => { f(S); delete S.planHist; SEQ_CACHE = null; save(); render(); }, planChange, planDay, planSeq, weekUnit, ALLUNITS, BUILD, go: v => go(v), get Q(){ return Q; }, get DR(){ return DR; }, get STT(){ return STT; }, get SPR(){ return SPR; }, sttLoad, spkAlign, SPEAK_PATH, render};
// ---------- Sự kiện ----------
const planDate = dstr => { const d = parseDs(dstr); return d < P0 ? P0 : d; };
const ACT = {
  finish: d => finish(d),
  "plan-done": d => { planMark(d.d, +d.k, true); render(); },
  nav: d => { PLANREF = null; if (d.v === "review") return go({name:"review"}); go({name: d.v}); },
  day: d => go({name:"day", d: d.d}),
  ics: () => exportIcs(),
  "plan-go": d => {
    const p = planDay(planDate(d.d)), t = p && p.tasks[+d.k]; if (!t || !t.go) return; const g = t.go; PLANREF = {d: d.d, k: +d.k};
    if (g.act === "start") ACT.start({k: g.k, id: g.id, p: g.p});
    else if (g.act === "review") go({name:"review"});
    else if (g.act === "role") startRole(g.id);
    else if (g.act === "spk") spkOpen(g.w, g.k);
    else if (g.act === "chat") S.settings.apiKey ? startChat() : go({name:"claude"});
    else if (g.act === "place-start") startPlace();
    else if (g.act === "unit") go({name:"unit", id: g.id});
    else if (g.act === "nav") go({name: g.v});
  },
  role: d => startRole(d.id),
  "role-send": () => roleCheck(),
  "role-text": () => { ROLE.showText = !ROLE.showText; render(); },
  "role-hint": () => { ROLE.hint = !ROLE.hint; render(); },
  chat: () => S.settings.apiKey ? startChat() : go({name:"claude"}),
  spk: d => spkOpen(d.w, d.k),
  "spk-rec": () => spkRecToggle(),
  "spk-next": () => spkNext(),
  "spk-vi": () => { SPR.showVi = !SPR.showVi; render(); },
  "spk-hide": () => { SPR.hideText = !SPR.hideText; render(); },
  "stt-load": () => { sttLoad().then(render, render); render(); },
  "claude-topic": d => openClaude(claudePrompt(d.t)),
  "claude-role": d => openClaude(claudeRolePrompt(RP.find(x => x.id === d.id))),
  "claude-copy": () => { const t = document.getElementById("cprompt"); if (t) copyText(t.value); },
  "chat-topic": d => { CHAT.topic = d.t; chatSend(true); },
  "chat-send": () => chatSend(false),
  "chat-new": () => startChat(),
  mic: d => micTo(d.target),
  "check-update": () => checkUpdate(true),
  "do-update": () => doUpdate(),
  "place-start": () => startPlace(),
  "place-skip": () => { planChange(() => { S.place = 0; S.placeSeen = true; }); go({name:"home"}); },
  "place-quit": () => { PT = null; go({name: S.placeSeen ? "home" : "welcome"}); },
  "place-ans": d => placeAnswer(+d.k),
  home: () => { PLANREF = null; go({name:"home"}); },
  settings: () => go({name:"settings"}),
  review: () => go({name:"review"}),
  "review-go": d => startReview(!!d.all),
  unit: d => go({name:"unit", id: d.id}),
  say: d => speak(d.t),
  sayslow: d => speak(d.t, true),
  start: d => {
    const u = uById(d.id);
    if (d.k === "learn") startLearn(u);
    else if (d.k === "grammar") go({name:"grammar", id: u.id});
    else if (BUILD[d.k]) startQuiz(d.k, u, BUILD[d.k](u));
    else if (d.k === "uwrite") go({name:"uwrite", id: u.id});
    else if (d.k === "write") go({name:"write", id: u.id, p: (d.p != null ? +d.p : S.lastP || 0) % WRITING_PROMPTS.length});
    else if (d.k === "speak") go({name:"speak", id: u.id, part: 1, i: 0});
  },
  replay: d => { const it = Q.items[Q.i]; if (it.script) return speakScript(it.script, !!d.slow); speak(it.listenSeq || it.listen || it.sentence, !!d.slow); },
  stop: () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); },
  showT: () => { const it = Q.items[Q.i]; it.showT = !it.showT; render(); },
  tab: d => { S.settings.tab = d.id; save(); render(); },
  "goal-edit": () => go({name:"goal"}),
  "goal-save": () => saveGoal(),
  "goal-type": d => { GOALDRAFT.type = d.v; GOALDRAFT.target = GOAL_OPTS[d.v][2]; render(); },
  "w-prev": () => { VIEW.p = (VIEW.p + WRITING_PROMPTS.length - 1) % WRITING_PROMPTS.length; WT = null; render(); },
  "w-next": () => { VIEW.p = (VIEW.p + 1) % WRITING_PROMPTS.length; WT = null; render(); },
  "w-claude": () => askCheck(WRITING_PROMPTS[VIEW.p], S.drafts[VIEW.p] || "", claudeLevel()),
  "uw-claude": () => { const u = uById(VIEW.id); askCheck(u.w.p, S.drafts[uwKey(u.id)] || "", u.lv); },
  "uw-done": () => {
    const id = VIEW.id, u = uById(id), n = wordCount(S.drafts[uwKey(id)] || "");
    if (n < u.w.n) return toast(`Cần ít nhất ${u.w.n} từ, bạn mới viết ${n} từ`);
    S.scores[id] = S.scores[id] || {}; if (!S.scores[id].uwrite) addXp(20); S.scores[id].uwrite = 1; save();
    planAuto(g => g.act === "start" && g.id === id && g.k === "uwrite"); render();
  },
  "w-done": () => { markUsed(VIEW.id, 30); finish({kind:"act", id: VIEW.id, k:"write"}); },
  "s-part": d => { VIEW.part = +d.p; VIEW.i = 0; VIEW.showA = false; TIMER = null; recStop(true); render(); },
  "s-next": () => { const n = SPK.filter(x => x.part === VIEW.part).length; VIEW.i = (VIEW.i + 1) % n; VIEW.showA = false; TIMER = null; recStop(true); RECURL = null; render(); },
  "s-ans": () => { VIEW.showA = !VIEW.showA; render(); },
  "s-timer": () => { TIMER = VIEW.part === 2 ? {phase:"prep", end: Date.now() + 60e3} : {phase:"talk", end: Date.now() + 45e3}; render(); },
  "rec": () => recToggle(),
  gquiz: d => { const u = uById(d.id); startQuiz("grammar", u, buildGrammar(u)); },
  flip: () => { FC.flipped = !FC.flipped; render(); },
  fc: d => fcAnswer(d.v === "1"),
  cards: d => startLearn(uById(d.id), true),
  drill: d => startDrill(uById(d.id), false),
  "dr-check": () => drCheck(),
  "theme-cycle": () => { const o = ["", "light", "dark"]; S.settings.theme = o[(o.indexOf(S.settings.theme || "") + 1) % 3]; save(); applyTheme(); render(); },
  "dr-reset": () => drReset(),
  "dr-next": () => drNext(),
  "dr-quit": () => { DR = null; render(); },
  mc: d => { const it = Q.items[Q.i]; if (it.done) return; it.chosen = it.options[+d.k]; grade(it, it.chosen === it.answer); if (it.sayAfter && it.chosen === it.answer) speak(it.sayAfter); },
  check: () => check(),
  next: () => next(),
  pickt: d => { const it = Q.items[Q.i]; const k = +d.k; if (!it.picked.includes(k)) { it.picked.push(k); render(); } },
  unpick: d => { const it = Q.items[Q.i]; it.picked.splice(+d.k, 1); render(); },
  clear: () => { Q.items[Q.i].picked = []; render(); },
  redo: () => {
    const v = VIEW, u = v.back ? uById(v.back) : null;
    if (v.redo === "review") return go({name:"review"});
    if (v.redo === "learn") return startLearn(u);
    if (BUILD[v.redo]) return startQuiz(v.redo, u, BUILD[v.redo](u));
  },
  export: () => { saveFile("jenglish-tien-do-" + today() + ".json", "application/json", JSON.stringify(S, null, 1)); },
  "sync-login": () => syncLogin(),
  "sync-now": () => SYNC.run(),
  "sync-out": () => SYNC.logout(),
  "jlife-web": () => { const u = "https://jlifevn.com/"; if (window.jeOpenURL) window.jeOpenURL(u); else window.open(u, "_blank"); },
  reset: d => {
    const btn = $app.querySelector('[data-act="reset"]');
    if (btn.dataset.sure) { S = defaults(); S.resetAt = Date.now(); save(); go({name:"home"}); }
    else { btn.dataset.sure = "1"; btn.textContent = "Nhấn lần nữa để xác nhận xóa"; }
  }
};
$app.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b || b.disabled) return;
  const f = ACT[b.dataset.act]; if (f) f(b.dataset);
});
$app.addEventListener("change", e => {
  const t = e.target, st = S.settings;
  if (t.id === "voice") { st.voice = t.value; save(); speak("Hello!"); }
  else if (t.id === "goal") { st.goal = +t.value; save(); render(); }
  else if (t.id === "unlock") { st.unlockAll = t.checked; save(); }
  else if (t.id === "apiKey") { st.apiKey = t.value.trim(); save(); }
  else if (t.id === "aiModel") { st.aiModel = t.value; save(); }
  else if (t.id === "theme") { st.theme = t.value; save(); applyTheme(); }
  else if (t.id === "sttModel") { st.sttModel = t.value; STT.pipe = null; save(); }
  else if (t.id === "studyTime") { st.studyTime = t.value; save(); }
  else if (t.dataset.plan != null) { planMark(t.dataset.d, +t.dataset.plan, t.checked); render(); }
  else if (t.id === "g-target") { GOALDRAFT.target = t.value; }
  else if (t.id === "g-mins") { GOALDRAFT.mins = +t.value; }
  else if (t.id === "import" && t.files[0]) {
    const r = new FileReader();
    r.onload = () => { try { const d = JSON.parse(r.result); if (typeof d !== "object" || !d.scores) throw 0; d.resetAt = Date.now(); localStorage.setItem(LS, JSON.stringify(d)); S = load(); save(); go({name:"home"}); } catch(err) { t.parentElement.textContent = "File không hợp lệ"; } };
    r.readAsText(t.files[0]);
  }
});
$app.addEventListener("input", e => {
  if (e.target.id === "essay") { if (VIEW.name === "uwrite") S.drafts[uwKey(VIEW.id)] = e.target.value; else { S.drafts[VIEW.p] = e.target.value; S.lastP = VIEW.p; if (!WT) WT = Date.now(); } updWrite(); clearTimeout(saveT); saveT = setTimeout(save, 600); return; }
  if (e.target.id === "rate") { S.settings.rate = +e.target.value; document.getElementById("rv").textContent = e.target.value; save(); } });
document.addEventListener("keydown", e => {
  if (e.target.tagName === "TEXTAREA") return;
  if (e.key === "Enter" && (e.target.id === "jl-name" || e.target.id === "jl-pass")) { e.preventDefault(); return e.target.id === "jl-name" ? document.getElementById("jl-pass").focus() : syncLogin(); }
  if (e.key === "Enter" && e.target.id === "rans") { e.preventDefault(); return roleCheck(); }
  if (e.key === "Enter" && e.target.id === "cin") { e.preventDefault(); return chatSend(false); }
  if (e.key === "Enter" && VIEW.name === "unit" && DR && e.target.dataset && e.target.dataset.dr !== undefined) {
    e.preventDefault(); if (DR.checked) return;
    const ins = [...$app.querySelectorAll("input[data-dr]")], k = ins.indexOf(e.target);
    return k < ins.length - 1 ? ins[k + 1].focus() : drCheck();
  }
  const inInput = e.target.tagName === "INPUT" && e.target.type === "text";
  if (VIEW.name === "learn" && FC) {
    if (e.code === "Space") { e.preventDefault(); ACT.flip(); }
    else if (FC.flipped && e.key === "1") fcAnswer(false);
    else if (FC.flipped && e.key === "2") fcAnswer(true);
  } else if (VIEW.name === "place" && PT) {
    if (/^[1-4]$/.test(e.key)) placeAnswer(+e.key - 1);
  } else if (VIEW.name === "quiz" && Q) {
    const it = Q.items[Q.i];
    if (e.key === "Enter") { e.preventDefault(); if (it.done) next(); else check(); }
    else if (!inInput && !it.done && it.t === "mc" && /^[1-4]$/.test(e.key) && it.options[+e.key - 1]) ACT.mc({k: String(+e.key - 1)});
  }
});

setInterval(tick, 500);
if (!S.placeSeen && S.place == null && !S.xp) VIEW = {name:"welcome"};
render();
SYNC = JESync.create({get: () => S, blank: () => JESync.pack(defaults()), changed: () => syncPaint(),
  set: d => { const st = {...S.settings, ...d.settings}; S = Object.assign(defaults(), d, {settings: st, lastP: S.lastP}); SEQ_CACHE = null; try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} }});
render();
// Kiểm tra bản mới lúc mở app, và mỗi 6 giờ nếu app vẫn để mở.
let UPD_AT = 0;
const updTick = () => { if (document.visibilityState !== "visible" || Date.now() - UPD_AT < 6 * 36e5) return; UPD_AT = Date.now(); checkUpdate(false); };
setTimeout(updTick, 1500); setInterval(updTick, 6e5); document.addEventListener("visibilitychange", updTick);
// Nút quay lại của Android: true nếu app đã xử lý.
window.JEBack = () => {
  if (VIEW.name === "today" || VIEW.name === "welcome") return false;
  const b = $app.querySelector(".back"); if (b) b.click(); else go({name:"today"});
  return true;
};
if (window.Native && window.Native.ready) window.Native.ready();
})();
