package main

// Máy chủ nội bộ (chỉ 127.0.0.1) để tải và lưu đệm thư viện + mô hình nhận giọng nói.
// Lần đầu tải từ cdn.jsdelivr.net / huggingface.co, các lần sau đọc từ ổ đĩa (dùng offline).

import (
	"io"
	"net"
	"net/http"
	"os"
	"path"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
)

var assetLocks sync.Map

// Chỉ cho phép đúng các nguồn cần thiết.
func upstreamFor(p string) (string, bool) {
	switch {
	case strings.HasPrefix(p, "/npm/@huggingface/transformers@"), strings.HasPrefix(p, "/npm/onnxruntime-web@"):
		return "https://cdn.jsdelivr.net" + p, true
	case strings.HasPrefix(p, "/hf/onnx-community/whisper-"), strings.HasPrefix(p, "/hf/Xenova/whisper-"):
		return "https://huggingface.co/" + strings.TrimPrefix(p, "/hf/"), true
	}
	return "", false
}

func contentType(p string) string {
	switch path.Ext(p) {
	case ".js", ".mjs":
		return "text/javascript"
	case ".wasm":
		return "application/wasm"
	case ".json":
		return "application/json"
	}
	return "application/octet-stream"
}

func startAssetServer(cacheDir string) (string, error) {
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		return "", err
	}
	h := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Headers", "*")
		if r.Method == http.MethodOptions {
			return
		}
		p := path.Clean(r.URL.Path)
		if strings.Contains(p, "..") {
			http.Error(w, "bad path", 400)
			return
		}
		up, ok := upstreamFor(p)
		if !ok {
			http.NotFound(w, r)
			return
		}
		local := filepath.Join(cacheDir, filepath.FromSlash(strings.TrimPrefix(p, "/")))
		mu, _ := assetLocks.LoadOrStore(local, &sync.Mutex{})
		mu.(*sync.Mutex).Lock()
		defer mu.(*sync.Mutex).Unlock()
		w.Header().Set("Content-Type", contentType(p))
		if _, err := os.Stat(local); err == nil {
			http.ServeFile(w, r, local)
			return
		}
		if err := fetchTee(up, local, w); err != nil {
			http.Error(w, err.Error(), 502)
		}
	})
	go http.Serve(ln, h)
	return "http://" + ln.Addr().String(), nil
}

// Tải từ nguồn, vừa gửi cho trang (để hiện tiến độ) vừa lưu vào ổ đĩa.
func fetchTee(url, dst string, w http.ResponseWriter) error {
	resp, err := http.Get(url)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if resp.StatusCode != 200 {
		return &httpErr{resp.Status}
	}
	if err := os.MkdirAll(filepath.Dir(dst), 0o755); err != nil {
		return err
	}
	tmp := dst + ".part"
	f, err := os.Create(tmp)
	if err != nil {
		return err
	}
	if resp.ContentLength > 0 {
		w.Header().Set("Content-Length", strconv.FormatInt(resp.ContentLength, 10))
	}
	_, err = io.Copy(io.MultiWriter(f, w), resp.Body)
	f.Close()
	if err != nil {
		os.Remove(tmp)
		return nil // đã gửi một phần, không thể báo lỗi HTTP nữa
	}
	return os.Rename(tmp, dst)
}

type httpErr struct{ s string }

func (e *httpErr) Error() string { return "tải thất bại: " + e.s }
