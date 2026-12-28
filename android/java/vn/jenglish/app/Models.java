package vn.jenglish.app;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.FilterInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;

/** Tải bộ nhận giọng nói một lần rồi giữ trong máy để dùng offline (giống windows/go-src/assets.go). */
final class Models {
    private final File dir;
    Models(File files) { dir = new File(files, "models"); }

    static final class Hit { InputStream in; long size; }

    private static String upstream(String p) {
        if (p.contains("..")) return null;
        if (p.startsWith("/npm/@huggingface/transformers@") || p.startsWith("/npm/onnxruntime-web@")) return "https://cdn.jsdelivr.net" + p;
        if (p.startsWith("/hf/onnx-community/whisper-") || p.startsWith("/hf/Xenova/whisper-")) return "https://huggingface.co" + p.substring(3);
        return null;
    }

    /** null nếu đường dẫn không thuộc bộ nhận giọng nói. */
    Hit get(String path) throws IOException {
        String url = upstream(path);
        if (url == null) return null;
        File f = new File(dir, path);
        Hit h = new Hit();
        if (f.isFile()) { h.in = new FileInputStream(f); h.size = f.length(); return h; }
        HttpURLConnection c = Updater.open(url);
        f.getParentFile().mkdirs();
        h.size = c.getContentLengthLong();
        h.in = new Tee(c.getInputStream(), File.createTempFile("tai", ".part", f.getParentFile()), f, h.size);
        return h;
    }

    /** Vừa đưa cho trang vừa ghi ra đĩa; chỉ giữ lại khi đã nhận đủ. */
    private static final class Tee extends FilterInputStream {
        private final File part, dst;
        private final long want;
        private OutputStream out;
        private long got;
        Tee(InputStream in, File part, File dst, long want) throws IOException { super(in); this.part = part; this.dst = dst; this.want = want; out = new FileOutputStream(part); }
        @Override public int read() throws IOException { byte[] b = new byte[1]; int n = read(b, 0, 1); return n < 0 ? -1 : b[0] & 255; }
        @Override public int read(byte[] b, int off, int len) throws IOException {
            int n = super.read(b, off, len);
            if (out != null) {
                if (n > 0) { try { out.write(b, off, n); got += n; } catch (IOException e) { drop(); } }
                else if (n < 0) { out.close(); out = null; if (want >= 0 && got != want || !part.renameTo(dst)) part.delete(); }
            }
            return n;
        }
        private void drop() { try { out.close(); } catch (IOException ignored) { } out = null; part.delete(); }
        @Override public void close() throws IOException {
            // WebView có thể đóng ngay sau byte cuối mà không đọc tới dấu hết tệp.
            if (out != null) { if (want >= 0 && got == want) { out.close(); out = null; if (!part.renameTo(dst)) part.delete(); } else drop(); }
            super.close();
        }
        @Override public boolean markSupported() { return false; }
    }
}
