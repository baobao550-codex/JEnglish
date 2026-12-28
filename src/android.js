// Cầu nối với vỏ Android (android/java/vn/jenglish/app/MainActivity.java). Trên trình duyệt và Windows, tệp này không làm gì.
(function(){
"use strict";
const N = window.Native; if (!N || !N.shell) return;
const wait = {}; let id = 0;
window.JEDone = (k, v) => { const f = wait[k]; delete wait[k]; if (f) f(v); };
const ask = f => new Promise(r => { wait[++id] = r; f(id); });

// WebView ghi localStorage xuống đĩa trễ vài giây. Khi rời app (và mỗi lần đồng bộ) cất thêm một bản qua vỏ Android,
// lần sau mở lên nếu localStorage cũ hơn thì lấy lại bản đó.
const KEYS = ["jenglish_v1", "jenglish_sync"], SEQ = "jenglish_seq";
window.jeMirror = () => {
  const n = (+localStorage.getItem(SEQ) || 0) + 1; localStorage.setItem(SEQ, n);
  N.mirror(JSON.stringify({n, v: KEYS.map(k => localStorage.getItem(k))}));
};
try {
  const m = JSON.parse(N.mirrored() || "null");
  if (m && m.n > (+localStorage.getItem(SEQ) || 0)) { KEYS.forEach((k, i) => m.v[i] == null ? localStorage.removeItem(k) : localStorage.setItem(k, m.v[i])); localStorage.setItem(SEQ, m.n); }
} catch (e) {}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") window.jeMirror(); });

window.JE_ANDROID = true;
window.JE_ASSET_BASE = location.origin;                       // vỏ Android tải và lưu đệm bộ nhận giọng nói
window.jeCheckUpdate = () => ask(k => N.checkUpdate(k));      // có bản mới thì tải sẵn luôn
window.jeApplyUpdate = async () => { N.applyUpdate(); return "ok"; };
window.jeOpenURL = u => { N.openUrl(u); return "ok"; };
window.jeSaveFile = (name, type, text) => ask(k => N.saveFile(k, name, type, text));
window.jeCopy = t => N.copy(t);
window.jeTheme = dark => N.theme(dark);

// WebView của Android không có speechSynthesis: dùng bộ đọc của máy.
if (!("speechSynthesis" in window)) {
  let voices = [];
  const synth = {onvoiceschanged: null, getVoices: () => voices, cancel: () => N.ttsStop(),
    speak: u => N.ttsSpeak(u.text, u.voice ? u.voice.name : "", u.lang || "en-US", u.rate || 1, u.pitch || 1)};
  Object.defineProperty(window, "speechSynthesis", {value: synth});
  window.SpeechSynthesisUtterance = function(text){ this.text = text; this.voice = null; this.lang = ""; this.rate = 1; this.pitch = 1; };
  window.JEVoices = () => { voices = JSON.parse(N.ttsVoices()); if (synth.onvoiceschanged) synth.onvoiceschanged(); };
  voices = JSON.parse(N.ttsVoices());
}
})();
