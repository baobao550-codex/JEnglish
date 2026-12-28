// node --test test/
const test = require("node:test"), assert = require("node:assert/strict"), {merge, pack, same} = require("../src/sync.js");
const S = o => ({xp:0, streak:0, lastDay:null, scores:{}, srs:{}, dayXp:{}, goal:null, drafts:{}, plan:{}, spk:{}, place:null, placeSeen:false, settings:{goal:50, unlockAll:false, studyTime:"20:00"}, ...o});
test("máy mới trống nhận nguyên tiến độ", () => {
  const pc = S({xp:90, streak:2, lastDay:"2026-12-28", dayXp:{"2026-12-27":40,"2026-12-28":50}, place:2, placeSeen:true, goal:{type:"ielts",target:"6.5",mins:90}, settings:{goal:100, unlockAll:true, studyTime:"19:00"}, resetAt:5});
  assert.ok(same(merge(null, S(), pc), pc));
});
test("lần đầu, hai máy đều có dữ liệu: không cộng đôi", () => {
  const a = S({xp:90, dayXp:{"2026-12-27":40,"2026-12-28":50}}), m = merge(null, a, S({xp:40, dayXp:{"2026-12-27":40}}));
  assert.equal(m.xp, 90); assert.equal(m.dayXp["2026-12-27"], 40);
});
test("hai máy cùng học lúc mất mạng: cộng XP, lấy điểm cao, giữ từ của cả hai", () => {
  const b = S({xp:10, lastDay:"2026-12-27", streak:1, dayXp:{"2026-12-27":10}, scores:{"A1-1":{learn:80}}, srs:{a:{b:2,d:5}, c:{b:1,d:1}}, plan:{"2027-1-1":[0,1]}});
  const m = S({...b, xp:30, lastDay:"2026-12-29", dayXp:{"2026-12-27":10,"2026-12-29":20}, scores:{"A1-1":{learn:80,vocab:90}}, srs:{a:{b:3,d:9}, c:{b:1,d:1}, x:{b:1,d:3}}, plan:{"2027-1-1":[1]}});
  const t = S({...b, xp:15, lastDay:"2026-12-28", streak:2, dayXp:{"2026-12-27":10,"2026-12-28":5}, scores:{"A1-1":{learn:95}}, srs:{a:{b:2,d:5}, c:{b:2,d:7}, y:{b:1,d:4}}, plan:{"2027-1-1":[0,1,3]}});
  for (const o of [merge(b, m, t), merge(b, t, m)]) {
    assert.equal(o.xp, 35); assert.equal(o.streak, 3); assert.equal(o.lastDay, "2026-12-29");
    assert.deepEqual(o.scores["A1-1"], {learn:95, vocab:90}); assert.deepEqual(o.plan["2027-1-1"], [1,3]);
    assert.ok(same(o.srs, {a:{b:3,d:9}, c:{b:2,d:7}, x:{b:1,d:3}, y:{b:1,d:4}}));
  }
});
test("đổi cấp và mục tiêu: bên có thay đổi thắng, đi cả cụm", () => {
  const b = S({place:0, goal:{type:"general"}}), t = S({place:2, goal:{type:"ielts"}, planHist:[{n:3}]});
  assert.ok(same(merge(b, S({...b, xp:5}), t).planHist, [{n:3}])); assert.equal(merge(b, S({place:1}), S({...b})).planHist, undefined);
});
test("xóa tiến độ trên một máy thì máy kia cũng xóa", () => {
  const b = S({xp:50, scores:{q:{x:1}}}); const o = merge(b, S({...b, xp:60}), S({resetAt:9})); assert.equal(o.xp, 0); assert.deepEqual(o.scores, {});
});
test("gộp hai lần cho cùng kết quả, thứ tự khóa không tạo khác biệt giả", () => {
  const b = S({xp:1}), m = S({xp:3, drafts:{0:"dài hơn"}}), t = S({xp:2, drafts:{0:"ngắn"}}), o = merge(b, m, t);
  assert.equal(o.drafts[0], "dài hơn"); assert.ok(same(merge(t, o, t), o)); assert.ok(same({a:1,b:[{c:1,d:2}]}, {b:[{d:2,c:1}],a:1}));
});
test("không gửi API key và cài đặt riêng của máy", () => {
  const p = pack({xp:1, lastP:3, settings:{apiKey:"sk", voice:"v", theme:"dark", goal:50}}); assert.deepEqual(p, {xp:1, settings:{goal:50}});
});
