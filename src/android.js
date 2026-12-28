// Cầu nối với vỏ Android (android/java/vn/jenglish/app/MainActivity.java). Trên trình duyệt và Windows, tệp này không làm gì.
(function(){
"use strict";
const N = window.Native; if (!N || !N.shell) return;
const wait = {}; let id = 0;
window.JEDone = (k, v) => { const f = wait[k]; delete wait[k]; if (f) f(v); };
const ask = f => new Promise(r => { wait[++id] = r; f(id); });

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
