package vn.jenglish.app;

import android.content.SharedPreferences;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Tự cập nhật. Toàn bộ app (bài học, giao diện) nằm trong JEnglish.html của mỗi bản phát hành trên GitHub,
 * nên vỏ Android chỉ cần tải tệp đó về; không phải cài lại APK, trừ khi bản mới cần vỏ mới hơn (thẻ meta je-shell).
 */
final class Updater {
    static final int SHELL = 1;
    static final String RELEASES = "https://github.com/baobao550-codex/jenglish/releases/latest";
    private static final String LATEST = "https://api.github.com/repos/baobao550-codex/jenglish/releases/latest";
    private static final Pattern VERSION = Pattern.compile("const APP_VERSION = \"([0-9.]+)\"");
    private static final Pattern NEEDS = Pattern.compile("<meta name=\"je-shell\" content=\"([0-9]+)\">");

    private final File dir, page;
    private final SharedPreferences prefs;
    private final String bundled, api;
    private String running;

    Updater(File files, SharedPreferences prefs, String bundled, String api) {
        dir = new File(files, "app");
        page = new File(dir, "JEnglish.html");
        this.prefs = prefs;
        this.bundled = bundled;
        this.api = api == null ? LATEST : api;
        running = bundled;
    }

    static boolean newer(String a, String b) {
        String[] x = a.split("\\."), y = b.split("\\.");
        for (int i = 0; i < 3; i++) {
            int p = i < x.length ? number(x[i]) : 0, q = i < y.length ? number(y[i]) : 0;
            if (p != q) return p > q;
        }
        return false;
    }
    private static int number(String s) { try { return Integer.parseInt(s.trim()); } catch (NumberFormatException e) { return 0; } }

    private String saved() { return page.isFile() ? prefs.getString("version", "0") : "0"; }

    /** Chọn trang sẽ mở: bản tải về nếu mới hơn bản trong APK, trừ khi nó đã mở hỏng 3 lần liền. null = bản trong APK. */
    synchronized File choose() {
        String v = saved();
        if (newer(v, bundled)) {
            int tries = prefs.getInt("tries", 0);
            if (tries < 3) {
                prefs.edit().putInt("tries", tries + 1).commit();
                running = v;
                return page;
            }
            prefs.edit().putString("bad", v).remove("version").putInt("tries", 0).commit();
        }
        page.delete();
        running = bundled;
        return null;
    }

    void loaded() { prefs.edit().putInt("tries", 0).apply(); }
    synchronized boolean pending() { return newer(saved(), running); }

    /** Hỏi GitHub, có bản mới thì tải sẵn. Trả về JSON cho checkUpdate() trong app.js. */
    synchronized String check() throws JSONException {
        JSONObject out = new JSONObject().put("current", running).put("hasUpdate", false);
        try {
            JSONObject r = new JSONObject(new String(read(open(api), 4 << 20), StandardCharsets.UTF_8));
            String v = r.getString("tag_name").replaceFirst("^v", ""), url = null;
            JSONArray files = r.getJSONArray("assets");
            for (int i = 0; i < files.length(); i++) if ("JEnglish.html".equals(files.getJSONObject(i).getString("name"))) url = files.getJSONObject(i).getString("browser_download_url");
            out.put("latest", v).put("notes", r.optString("body"));
            if (url == null || !newer(v, running) || v.equals(prefs.getString("bad", ""))) return out.toString();
            if (!saved().equals(v)) {
                byte[] html = read(open(url), 40 << 20);
                String text = new String(html, StandardCharsets.UTF_8);
                Matcher m = VERSION.matcher(text), n = NEEDS.matcher(text);
                if (!text.trim().endsWith("</html>") || !m.find() || !m.group(1).equals(v)) return out.put("error", "bản tải về không hợp lệ").toString();
                if (n.find() && number(n.group(1)) > SHELL) return out.put("hasUpdate", true).put("needApk", true).toString();
                dir.mkdirs();
                File tmp = new File(dir, "tai.tmp");
                try (FileOutputStream o = new FileOutputStream(tmp)) { o.write(html); o.getFD().sync(); }
                if (!tmp.renameTo(page)) throw new IOException("rename");
                prefs.edit().putString("version", v).putInt("tries", 0).commit();
            }
            return out.put("hasUpdate", true).put("ready", true).toString();
        } catch (JSONException e) {
            return out.put("error", "dữ liệu không hợp lệ").toString();
        } catch (IOException e) {
            return out.put("error", e instanceof Http ? "GitHub trả về " + e.getMessage() : "không có mạng").toString();
        }
    }

    static final class Http extends IOException { Http(int code) { super(String.valueOf(code)); } }

    static HttpURLConnection open(String url) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        c.setRequestProperty("User-Agent", "JEnglish-Android");
        c.setRequestProperty("Accept-Encoding", "identity"); // để biết dung lượng thật, hiện được phần trăm
        if (c.getResponseCode() != 200) { int code = c.getResponseCode(); c.disconnect(); throw new Http(code); }
        return c;
    }

    static byte[] read(HttpURLConnection c, int max) throws IOException {
        long want = c.getContentLengthLong();
        try (InputStream in = c.getInputStream()) {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[65536];
            for (int n; (n = in.read(b)) > 0; ) { o.write(b, 0, n); if (o.size() > max) throw new IOException("too big"); }
            if (want >= 0 && o.size() != want) throw new IOException("cut");
            return o.toByteArray();
        } finally { c.disconnect(); }
    }

    static InputStream file(File f) throws IOException { return new FileInputStream(f); }
}
