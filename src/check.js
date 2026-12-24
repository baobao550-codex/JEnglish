// Kiểm tra dữ liệu bài học: node src/check.js
const fs = require("fs"), path = require("path");
const files = fs.readdirSync(__dirname).filter(f => /^data\d*\.js$/.test(f)).sort((a, b) => (parseInt(a.slice(4)) || 1) - (parseInt(b.slice(4)) || 1));
const D = new Function(files.map(f => fs.readFileSync(path.join(__dirname, f), "utf8")).join("\n") + "\nreturn {DATA, TRACKS, WRITING_PROMPTS};")();
const err = [], seen = {}, lines = s => s.trim().split("\n").map(l => l.split("|"));
const norm = s => s.toLowerCase().replace(/\s+/g, " ").trim();
let nq = 0;
function mc(id, s, n, expl){
  lines(s).forEach(p => { nq++;
    if (p.length !== n + 1 + (expl ? 1 : 0)) err.push(`${id}: sai số cột (${p.length}): ${p[0]}`);
    if (p.some(x => !x.trim())) err.push(`${id}: ô trống: ${p[0]}`);
    const o = p.slice(1, n + 1).map(norm); if (new Set(o).size !== o.length) err.push(`${id}: trùng đáp án: ${p[0]}`);
  });
}
[...D.DATA, ...D.TRACKS].forEach(l => l.units.forEach((u, i) => {
  const id = `${l.id}-${i + 1}`, core = !l.track, exam = l.track === "toeic" || l.track === "ielts";
  if (u.skill || l.track === "pron") return;
  const ws = lines(u.v); if (ws.length !== 12) err.push(`${id}: ${ws.length} từ`);
  ws.forEach(w => { if (w.length !== 4) err.push(`${id}: từ sai cột: ${w}`); const k = norm(w[0]); if (seen[k]) err.push(`${id}: trùng từ "${k}" với ${seen[k]}`); seen[k] = id;
    if (w[2].length > 40) err.push(`${id}: nghĩa dài: ${w[2]}`);
    // câu ví dụ phải chứa từ (so theo 3 chữ đầu của một từ trong cụm)
    if (!k.split(/[ -]/).some(t => norm(w[3]).includes(t.slice(0, Math.min(4, Math.max(2, t.length - 1)))))) err.push(`${id}: ví dụ không chứa từ: ${w[0]} / ${w[3]}`); });
  const vis = ws.map(w => norm(w[2])); vis.forEach((v, k) => { if (vis.indexOf(v) !== k) err.push(`${id}: hai từ cùng nghĩa: ${v}`); });
  mc(id + " q", u.q, 4, true); lines(u.q).forEach(p => { if (p[0].split("___").length !== 2) err.push(`${id}: q cần đúng một ___: ${p[0]}`); });
  if (!u.r || !u.ls) err.push(`${id}: thiếu bài đọc/nghe`);
  if (core && !u.w) err.push(`${id}: thiếu bài viết`);
  if (u.w) { const n = u.w.m.split(/\s+/).length; if (n < u.w.n) err.push(`${id}: bài mẫu ${n} < ${u.w.n} từ`); }
  if (u.r && u.r.q) mc(id + " r", u.r.q, 4, false);
  if (u.r && u.r.tf) lines(u.r.tf).forEach(p => { nq++; if (p.length !== 3 || !["TRUE", "FALSE", "NOT GIVEN"].includes(p[1])) err.push(`${id} tf: ${p}`); });
  if (u.ls) mc(id + " ls", u.ls.q, 4, false);
  if (u.qr) mc(id + " qr", u.qr, 3, false);
}));
console.log([...D.DATA, ...D.TRACKS].map(l => l.id + " " + l.units.length).join(", "), "|", Object.keys(seen).length, "từ,", nq, "câu hỏi,", D.WRITING_PROMPTS.length, "đề viết");
if (err.length) { console.log(err.join("\n")); process.exit(1); } else console.log("OK");
