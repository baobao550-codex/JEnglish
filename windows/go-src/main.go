package main

import (
	_ "embed"
	"os"
	"os/exec"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	webview2 "github.com/jchv/go-webview2"
)

//go:embed index.html
var page string

//go:embed VERSION
var versionFile string

// Kho GitHub chứa các bản phát hành (Releases) của JEnglish.
const updateRepo = "baobao550-codex/jenglish"

func appVersion() string { return strings.TrimSpace(versionFile) }

func main() {
	if len(os.Args) > 1 && os.Args[1] == "--updated" {
		time.Sleep(2 * time.Second) // chờ bản cũ đóng hẳn
	}
	cleanupOldExe()

	dir, err := os.UserConfigDir()
	if err != nil {
		dir = os.TempDir()
	}
	data := filepath.Join(dir, "JEnglish")
	os.MkdirAll(data, 0o755)
	// Trang được nạp qua file:// trong thư mục dữ liệu để localStorage giữ nguyên giữa các lần mở.
	htmlPath := filepath.Join(data, "JEnglish.html")
	os.WriteFile(htmlPath, []byte(page), 0o644)

	w := webview2.NewWithOptions(webview2.WebViewOptions{
		Debug:     false,
		AutoFocus: true,
		DataPath:  filepath.Join(data, "webview"),
		WindowOptions: webview2.WindowOptions{
			Title:  "JEnglish - Học tiếng Anh",
			Width:  1200,
			Height: 820,
			Center: true,
			IconId: 1, // nhóm icon trong rsrc_windows_amd64.syso
		},
	})
	if w == nil {
		showError()
		return
	}
	defer w.Destroy()
	w.SetSize(1200, 820, webview2.HintNone)

	// Máy chủ nội bộ cho bộ nhận giọng nói (lưu đệm trong %APPDATA%\JEnglish\cache).
	if base, err := startAssetServer(filepath.Join(data, "cache")); err == nil {
		w.Init("window.JE_ASSET_BASE = " + strconv.Quote(base) + ";")
	}

	// Hàm cho JavaScript gọi: kiểm tra và cài bản cập nhật từ GitHub Releases.
	w.Bind("jeCheckUpdate", func() string { return checkUpdate() })
	w.Bind("jeApplyUpdate", func() string {
		if err := applyUpdate(); err != nil {
			return err.Error()
		}
		w.Terminate()
		return "ok"
	})

	// Mở liên kết claude.ai trong trình duyệt mặc định (chỉ cho phép claude.ai và jlifevn.com).
	w.Bind("jeOpenURL", func(u string) string {
		if !strings.HasPrefix(u, "https://claude.ai/") && !strings.HasPrefix(u, "https://jlifevn.com/") {
			return "blocked"
		}
		if err := exec.Command("rundll32", "url.dll,FileProtocolHandler", u).Start(); err != nil {
			return err.Error()
		}
		return "ok"
	})

	w.Navigate("file:///" + filepath.ToSlash(htmlPath))
	w.Run()
}
