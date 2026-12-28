// Chạy trên máy ảo Android đang mở: cài APK, thử giọng đọc, micro, đăng nhập, bộ nhận giọng nói, tự cập nhật, nút quay lại, xoay màn hình.
const {_android} = require("playwright-core"), assert = require("assert/strict"), fs = require("fs"), http = require("http"), {execFileSync} = require("child_process");
const PKG = "vn.jenglish.app", dir = "dist-android/anh", PORT = 9123, VER = fs.readFileSync("src/VERSION", "utf8").trim();
const adb = (...a) => execFileSync("adb", a, {encoding: "utf8", maxBuffer: 1e8}), sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (what, f, n = 60) => { for (let i = 0; i < n; i++) { if (await f()) return; await sleep(1000); } throw new Error("Chờ mãi không thấy: " + what); };
const shot = async n => { await sleep(1200); fs.writeFileSync(`${dir}/${n}.png`, execFileSync("adb", ["exec-out", "screencap", "-p"], {maxBuffer: 1e8})); };
const top = () => adb("shell", "dumpsys", "activity", "activities").split("\n").filter(l => /ResumedActivity/.test(l)).join();
// Bản phát hành giả: cùng nội dung, số phiên bản cao hơn
let rel = {v: "9.0.0", html: v => fs.readFileSync("JEnglish.html", "utf8").replace(`APP_VERSION = "${VER}"`, `APP_VERSION = "${v}"`)};
const srv = http.createServer((q, s) => q.url === "/latest" ? s.end(JSON.stringify({tag_name: "v" + rel.v, body: "", assets: [{name: "JEnglish.html", browser_download_url: `http://127.0.0.1:${PORT}/html`}]})) : s.end(rel.html(rel.v)));
(async () => {
  fs.mkdirSync(dir, {recursive: true}); srv.listen(PORT);
  adb("install", "-r", "dist-android/thu.apk"); adb("shell", "settings", "put", "global", "hide_error_dialogs", "1"); adb("reverse", `tcp:${PORT}`, `tcp:${PORT}`);
  const [dev] = await _android.devices(); dev.setDefaultTimeout(60000);
  const launch = async (...x) => { adb("shell", "am", "start", "-W", "-n", `${PKG}/.MainActivity`, ...x); const p = await (await dev.webView({pkg: PKG})).page(); p.setDefaultTimeout(20000); p.on("pageerror", e => { console.log("PAGEERROR", e.message); process.exitCode = 1; }); await p.waitForSelector("nav.side"); return p; };
  const stop = async () => { adb("shell", "am", "force-stop", PKG); await sleep(1500); };
  const ver = p => p.innerText(".side-foot .muted");
  let p = await launch(); await shot("1-chao");
  console.log("khung", await p.evaluate(() => [innerWidth, innerHeight, devicePixelRatio, navigator.userAgent].join(" ")));
  assert.ok((await ver(p)).includes("v" + VER));
  // Giọng đọc
  await until("bộ đọc", () => p.evaluate(() => "speechSynthesis" in window && speechSynthesis.getVoices().length > 0), 20).catch(() => console.log("CHÚ Ý: máy ảo không có giọng tiếng Anh"));
  console.log("giọng", await p.evaluate(() => JSON.stringify(speechSynthesis.getVoices().slice(0, 4))));
  await p.evaluate(() => { const u = new SpeechSynthesisUtterance("Hello, how are you today?"); speechSynthesis.speak(u); }); await sleep(1500);
  // Đăng nhập: gọi máy chủ JLife thật với tài khoản không có, chỉ để biết đường mạng thông
  await p.click("nav.side [data-v=settings]"); await p.fill("#jl-name", "khong-co-tai-khoan-nay"); await p.fill("#jl-pass", "x"); await p.click("[data-act=sync-login]");
  await until("máy chủ JLife trả lời", async () => /Sai tên đăng nhập/.test(await p.innerText("#acc"))); await shot("2-dang-nhap");
  // Micro
  adb("shell", "pm", "grant", PKG, "android.permission.RECORD_AUDIO");
  const mic = await p.evaluate(() => navigator.mediaDevices.getUserMedia({audio: true}).then(s => { s.getTracks().forEach(t => t.stop()); return "ok"; }, e => e.name)); console.log("micro", mic); assert.notEqual(mic, "NotAllowedError");
  // Bộ nhận giọng nói: tải qua vỏ Android, lưu trong máy, lần sau dùng được khi mất mạng
  const stt = q => q.evaluate(async () => { const t0 = Date.now(), f = await JE_DEBUG.sttLoad(), t1 = Date.now(); await f(new Float32Array(48000).map((_, i) => Math.sin(i / 9) / 9)); return [t1 - t0, Date.now() - t1]; });
  console.log("nạp / chấm 3 giây (ms)", await stt(p)); const files = adb("shell", "run-as", PKG, "find", "files/models", "-type", "f"); console.log(files); assert.ok(/\.onnx/.test(files) && !/\.part/.test(files));
  await stop(); adb("shell", "cmd", "connectivity", "airplane-mode", "enable"); await sleep(3000); p = await launch(); console.log("mất mạng (ms)", await stt(p)); assert.equal(adb("shell", "run-as", PKG, "find", "files/models", "-name", "*.part").trim(), "");
  adb("shell", "cmd", "connectivity", "airplane-mode", "disable"); await sleep(5000);
  // Nút quay lại, bàn phím ảo
  await p.click("nav.side [data-v=calendar]"); adb("shell", "input", "keyevent", "BACK"); await until("quay lại Hôm nay", () => p.evaluate(() => !!document.querySelector("nav.side .on[data-v=today]")), 10);
  // Lưu tệp bằng trình chọn của Android
  await p.click("nav.side [data-v=settings]"); await p.click("[data-act=export]"); await until("trình chọn tệp", () => /documentsui/.test(top()), 20);
  for (let i = 0; i < 4 && !top().includes(PKG); i++) { adb("shell", "input", "keyevent", "BACK"); await sleep(2000); }
  // Tự cập nhật: tải sẵn, giữ tiến độ, lần mở sau dùng bản mới
  await p.evaluate(() => JE_DEBUG.set(s => { s.xp = 77; s.placeSeen = true; s.place = 1; })); adb("shell", "input", "keyevent", "HOME"); await sleep(1000); await stop(); // tắt hẳn ngay sau khi rời app
  const api = ["--es", "api", `http://127.0.0.1:${PORT}/latest`];
  p = await launch(...api); await p.waitForSelector(".update-bar"); assert.match(await p.innerText(".update-bar"), /v9\.0\.0.*Đã tải xong/s); await shot("3-co-ban-moi"); await stop();
  p = await launch(...api); assert.match(await ver(p), /v9\.0\.0/); assert.equal(await p.evaluate(() => JE_DEBUG.S().xp), 77);
  rel.v = "9.0.1"; await stop(); p = await launch(...api); await p.click(".update-bar [data-act=do-update]"); await until("Dùng ngay", async () => /v9\.0\.1/.test(await ver(p).catch(() => "")), 20); await shot("4-da-cap-nhat");
  // Bản mới bị hỏng: sau 3 lần mở không lên thì về bản trong APK
  rel = {v: "9.0.2", html: v => `<!DOCTYPE html><html><body><nav class="side">Trang hỏng</nav><script>const APP_VERSION = "${v}";</script></body></html>`}; await stop(); p = await launch(...api); await p.waitForSelector(".update-bar"); await stop();
  for (let i = 0; i < 3; i++) { await launch(...api); await stop(); }
  p = await launch(...api); assert.ok((await ver(p)).includes("v" + VER)); await sleep(4000); assert.equal(await p.locator(".update-bar").count(), 0);
  await shot("5-hom-nay"); adb("shell", "settings", "put", "system", "accelerometer_rotation", "0"); adb("shell", "settings", "put", "system", "user_rotation", "1"); await sleep(3000); await shot("6-xoay"); await dev.close();
  // Bản phát hành: mở lên không văng, không gỡ lỗi được
  adb("uninstall", PKG); adb("install", "dist-android/thu-release.apk"); adb("logcat", "-c"); adb("shell", "am", "start", "-W", "-n", `${PKG}/.MainActivity`); await sleep(5000); await shot("7-ban-phat-hanh");
  assert.ok(adb("shell", "pidof", PKG).trim()); assert.doesNotMatch(adb("logcat", "-d"), /FATAL EXCEPTION/);
  console.log("ANDROID OK");
})().then(() => process.exit(), async e => { console.error(String(e.stack).slice(0, 1500)); try { await shot("loi"); fs.writeFileSync(dir + "/logcat.txt", adb("logcat", "-d", "-t", "1500")); } catch {} process.exit(1); });
