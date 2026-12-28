package vn.jenglish.app;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** Vỏ Android: hiện JEnglish.html, lo giọng đọc, micro, lưu tệp và tự cập nhật. Phía trang web: src/android.js. */
public final class MainActivity extends Activity {
    private static final String HOST = "app.jenglish.local", HOME = "https://" + HOST + "/index.html";
    private static final int SAVE = 1, OPEN = 2, MIC = 3;
    private static final long AWAY = 30 * 60 * 1000;

    private WebView web;
    private FrameLayout root;
    private Updater updater;
    private Models models;
    private TextToSpeech tts;
    private volatile boolean ttsReady;
    private volatile File page;
    private long leftAt;
    private int saveId;
    private String saveText;
    private ValueCallback<Uri[]> chooser;
    private PermissionRequest micAsk;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        boolean debug = (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0; // chỉ bản kiểm thử
        String version = "0";
        try { version = getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (PackageManager.NameNotFoundException ignored) { }
        updater = new Updater(getFilesDir(), getSharedPreferences("update", MODE_PRIVATE), version, debug ? getIntent().getStringExtra("api") : null);
        models = new Models(getFilesDir());
        root = new FrameLayout(this);
        setContentView(root);
        root.setOnApplyWindowInsetsListener((v, i) -> { pad(i); return i; });
        if (debug) WebView.setWebContentsDebuggingEnabled(true);
        tts = new TextToSpeech(this, s -> {
            ttsReady = s == TextToSpeech.SUCCESS;
            if (ttsReady) js("window.JEVoices && JEVoices()");
        });
        start();
    }

    private void start() {
        web = new WebView(this);
        root.addView(web, 0, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setGeolocationEnabled(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setWebViewClient(new Pages());
        web.setWebChromeClient(new Chrome());
        web.addJavascriptInterface(new Bridge(), "Native");
        paint((getResources().getConfiguration().uiMode & android.content.res.Configuration.UI_MODE_NIGHT_MASK) == android.content.res.Configuration.UI_MODE_NIGHT_YES);
        show();
    }

    private void show() { page = updater.choose(); web.loadUrl(HOME); }
    private void js(String code) { runOnUiThread(() -> { if (web != null) web.evaluateJavascript(code, null); }); }
    private void done(int id, Object value) { js("window.JEDone && JEDone(" + id + "," + (value instanceof String ? JSONObject.quote((String) value) : value) + ")"); }

    /** Chừa thanh trạng thái, thanh điều hướng và bàn phím; từ Android 15 app luôn vẽ tràn viền. */
    @SuppressWarnings("deprecation")
    private void pad(WindowInsets i) {
        if (Build.VERSION.SDK_INT >= 30) {
            android.graphics.Insets p = i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            root.setPadding(p.left, p.top, p.right, p.bottom);
        } else root.setPadding(i.getSystemWindowInsetLeft(), i.getSystemWindowInsetTop(), i.getSystemWindowInsetRight(), i.getSystemWindowInsetBottom());
    }

    @SuppressWarnings("deprecation")
    private void paint(boolean dark) {
        int bg = Color.parseColor(dark ? "#07130D" : "#F3F8F5");
        root.setBackgroundColor(bg);
        web.setBackgroundColor(bg);
        int f = View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION;
        if (!dark) f |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        root.setSystemUiVisibility(f);
    }

    @Override protected void onStart() {
        super.onStart();
        // App nằm nền lâu mới mở lại: chuyển luôn sang bản mới đã tải sẵn.
        if (leftAt > 0 && SystemClock.elapsedRealtime() - leftAt > AWAY && updater.pending()) show();
        leftAt = 0;
    }
    @Override protected void onStop() { leftAt = SystemClock.elapsedRealtime(); tts.stop(); super.onStop(); }
    @Override protected void onDestroy() { tts.shutdown(); if (web != null) { web.destroy(); web = null; } super.onDestroy(); }

    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() {
        web.evaluateJavascript("window.JEBack ? JEBack() : false", r -> { if (!"true".equals(r)) moveTaskToBack(true); });
    }

    private boolean browse(String url) {
        Uri u = Uri.parse(url);
        if (!"https".equals(u.getScheme())) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE)); return true; } catch (ActivityNotFoundException e) { return false; }
    }

    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
        if (request == OPEN && chooser != null) { chooser.onReceiveValue(uri == null ? null : new Uri[] {uri}); chooser = null; }
        if (request != SAVE) return;
        String text = saveText;
        saveText = null;
        boolean ok = false;
        if (uri != null && text != null) try (OutputStream o = getContentResolver().openOutputStream(uri, "wt")) { o.write(text.getBytes(StandardCharsets.UTF_8)); ok = true; } catch (IOException | RuntimeException ignored) { }
        done(saveId, ok);
    }

    @Override public void onRequestPermissionsResult(int request, String[] names, int[] grants) {
        super.onRequestPermissionsResult(request, names, grants);
        if (request != MIC || micAsk == null) return;
        if (grants.length > 0 && grants[0] == PackageManager.PERMISSION_GRANTED) micAsk.grant(new String[] {PermissionRequest.RESOURCE_AUDIO_CAPTURE}); else micAsk.deny();
        micAsk = null;
    }

    private final class Chrome extends WebChromeClient {
        @Override public void onPermissionRequest(PermissionRequest r) {
            boolean audio = r.getResources().length == 1 && PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r.getResources()[0]);
            if (!audio || !HOST.equals(r.getOrigin().getHost())) { r.deny(); return; }
            if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) { r.grant(r.getResources()); return; }
            if (micAsk != null) micAsk.deny();
            micAsk = r;
            requestPermissions(new String[] {Manifest.permission.RECORD_AUDIO}, MIC);
        }
        @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
            if (chooser != null) chooser.onReceiveValue(null);
            chooser = cb;
            try { startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), OPEN); return true; }
            catch (ActivityNotFoundException e) { chooser = null; return false; }
        }
    }

    private final class Pages extends WebViewClient {
        private WebResourceResponse reply(int code, String type, java.io.InputStream in, long size) {
            Map<String, String> h = new HashMap<>();
            if (size >= 0) h.put("Content-Length", String.valueOf(size));
            h.put("Cache-Control", "no-store");
            return new WebResourceResponse(type, type.startsWith("text") ? "utf-8" : null, code, code == 200 ? "OK" : "Error", h, in);
        }
        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!HOST.equals(u.getHost())) return null;
            String p = u.getPath() == null ? "" : u.getPath();
            try {
                if ("/index.html".equals(p)) {
                    File f = page;
                    return reply(200, "text/html", f != null ? Updater.file(f) : getAssets().open("JEnglish.html"), -1);
                }
                Models.Hit h = models.get(p);
                if (h != null) return reply(200, p.endsWith(".js") || p.endsWith(".mjs") ? "text/javascript" : p.endsWith(".wasm") ? "application/wasm" : p.endsWith(".json") ? "application/json" : "application/octet-stream", h.in, h.size);
            } catch (Updater.Http e) {
                return reply("404".equals(e.getMessage()) ? 404 : 502, "text/plain", new ByteArrayInputStream(new byte[0]), 0);
            } catch (IOException e) {
                return reply(502, "text/plain", new ByteArrayInputStream(new byte[0]), 0);
            }
            return reply(404, "text/plain", new ByteArrayInputStream(new byte[0]), 0);
        }
        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            if (HOST.equals(r.getUrl().getHost())) return false;
            browse(r.getUrl().toString());
            return true;
        }
        /** Hệ thống có thể tắt phần hiển thị khi máy thiếu bộ nhớ: dựng lại thay vì văng app. */
        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            if (v != web) return true;
            root.removeView(v);
            v.destroy();
            start();
            return true;
        }
    }

    /* ---------- Những gì trang web gọi được ---------- */

    private final class Bridge {
        @JavascriptInterface public int shell() { return Updater.SHELL; }
        @JavascriptInterface public void ready() { updater.loaded(); }
        @JavascriptInterface public synchronized void mirror(String text) {
            File tmp = new File(getFilesDir(), "tien-do.tmp");
            try (java.io.FileOutputStream o = new java.io.FileOutputStream(tmp)) { o.write(text.getBytes(StandardCharsets.UTF_8)); o.getFD().sync(); } catch (IOException e) { return; }
            tmp.renameTo(new File(getFilesDir(), "tien-do.json"));
        }
        @JavascriptInterface public synchronized String mirrored() {
            File f = new File(getFilesDir(), "tien-do.json");
            try (java.io.FileInputStream in = new java.io.FileInputStream(f)) {
                byte[] b = new byte[(int) f.length()];
                new java.io.DataInputStream(in).readFully(b);
                return new String(b, StandardCharsets.UTF_8);
            } catch (IOException e) { return ""; }
        }
        @JavascriptInterface public void theme(boolean dark) { runOnUiThread(() -> paint(dark)); }
        @JavascriptInterface public void openUrl(String url) { runOnUiThread(() -> browse(url)); }
        @JavascriptInterface public void copy(String text) { runOnUiThread(() -> getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("JEnglish", text))); }
        @JavascriptInterface public void checkUpdate(int id) {
            new Thread(() -> { try { done(id, updater.check()); } catch (JSONException e) { done(id, "{}"); } }).start();
        }
        @JavascriptInterface public void applyUpdate() {
            runOnUiThread(() -> { if (updater.pending()) show(); else browse(Updater.RELEASES); });
        }
        @JavascriptInterface public void saveFile(int id, String name, String type, String text) {
            runOnUiThread(() -> {
                saveId = id;
                saveText = text;
                try { startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(type).putExtra(Intent.EXTRA_TITLE, name), SAVE); }
                catch (ActivityNotFoundException e) { done(id, false); }
            });
        }

        /** Giọng tiếng Anh có trên máy; bỏ giọng chưa tải về. */
        @JavascriptInterface public String ttsVoices() throws JSONException {
            JSONArray out = new JSONArray();
            if (!ttsReady) return "[]";
            Set<Voice> all = null;
            try { all = tts.getVoices(); } catch (RuntimeException ignored) { }
            if (all != null) for (Voice v : all) {
                if (!"en".equals(v.getLocale().getLanguage()) || v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                out.put(new JSONObject().put("name", v.getName()).put("lang", v.getLocale().toLanguageTag()).put("localService", !v.isNetworkConnectionRequired()));
            }
            return out.toString();
        }
        @JavascriptInterface public void ttsStop() { if (ttsReady) tts.stop(); }
        @JavascriptInterface public void ttsSpeak(String text, String voice, String lang, float rate, float pitch) {
            if (!ttsReady) return;
            Voice pick = null;
            try { for (Voice v : tts.getVoices()) if (v.getName().equals(voice)) pick = v; } catch (RuntimeException ignored) { }
            if (pick != null) tts.setVoice(pick); else tts.setLanguage(Locale.forLanguageTag(lang));
            tts.setSpeechRate(rate);
            tts.setPitch(pitch);
            tts.speak(text, TextToSpeech.QUEUE_ADD, null, "je");
        }
    }
}
