package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"os/exec"
	"strconv"
	"strings"
	"time"
)

type release struct {
	TagName string `json:"tag_name"`
	Body    string `json:"body"`
	Assets  []struct {
		Name string `json:"name"`
		URL  string `json:"browser_download_url"`
	} `json:"assets"`
}

var latestURL string

func client() *http.Client { return &http.Client{Timeout: 60 * time.Second} }

// So sánh phiên bản dạng 1.2.3; trả về true nếu a mới hơn b.
func newer(a, b string) bool {
	pa, pb := strings.Split(strings.TrimPrefix(a, "v"), "."), strings.Split(strings.TrimPrefix(b, "v"), ".")
	for i := 0; i < 3; i++ {
		var x, y int
		if i < len(pa) {
			x, _ = strconv.Atoi(pa[i])
		}
		if i < len(pb) {
			y, _ = strconv.Atoi(pb[i])
		}
		if x != y {
			return x > y
		}
	}
	return false
}

func checkUpdate() string {
	out := map[string]interface{}{"current": appVersion(), "hasUpdate": false}
	req, _ := http.NewRequest("GET", "https://api.github.com/repos/"+updateRepo+"/releases/latest", nil)
	req.Header.Set("Accept", "application/vnd.github+json")
	req.Header.Set("User-Agent", "JEnglish-updater")
	res, err := client().Do(req)
	if err != nil {
		out["error"] = "không có mạng"
		return toJSON(out)
	}
	defer res.Body.Close()
	if res.StatusCode != 200 {
		out["error"] = fmt.Sprintf("GitHub trả về %d", res.StatusCode)
		return toJSON(out)
	}
	var r release
	if err := json.NewDecoder(res.Body).Decode(&r); err != nil {
		out["error"] = "dữ liệu không hợp lệ"
		return toJSON(out)
	}
	for _, a := range r.Assets {
		if strings.EqualFold(a.Name, "JEnglish.exe") {
			latestURL = a.URL
		}
	}
	out["latest"] = strings.TrimPrefix(r.TagName, "v")
	out["notes"] = r.Body
	out["hasUpdate"] = latestURL != "" && newer(r.TagName, appVersion())
	return toJSON(out)
}

// Tải bản mới, đổi tên file đang chạy thành .old, đặt bản mới vào chỗ cũ rồi mở lại app.
func applyUpdate() error {
	if latestURL == "" {
		return errors.New("chưa có thông tin bản mới")
	}
	exe, err := os.Executable()
	if err != nil {
		return err
	}
	req, _ := http.NewRequest("GET", latestURL, nil)
	req.Header.Set("User-Agent", "JEnglish-updater")
	res, err := (&http.Client{Timeout: 10 * time.Minute}).Do(req)
	if err != nil {
		return errors.New("không tải được bản mới")
	}
	defer res.Body.Close()
	if res.StatusCode != 200 {
		return fmt.Errorf("tải bản mới lỗi %d", res.StatusCode)
	}
	tmp := exe + ".new"
	f, err := os.Create(tmp)
	if err != nil {
		return err
	}
	n, err := io.Copy(f, res.Body)
	f.Close()
	if err != nil || n < 1<<20 {
		os.Remove(tmp)
		return errors.New("file tải về không đầy đủ")
	}
	old := exe + ".old"
	os.Remove(old)
	if err := os.Rename(exe, old); err != nil {
		os.Remove(tmp)
		return err
	}
	if err := os.Rename(tmp, exe); err != nil {
		os.Rename(old, exe)
		return err
	}
	return exec.Command(exe, "--updated").Start()
}

func cleanupOldExe() {
	if exe, err := os.Executable(); err == nil {
		os.Remove(exe + ".old")
	}
}

func toJSON(v interface{}) string { b, _ := json.Marshal(v); return string(b) }
