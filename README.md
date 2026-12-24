# JEnglish

App học tiếng Anh cho người Việt: lộ trình A1–C1, Phát âm, TOEIC, IELTS, lịch học 2027 (90 phút/ngày), hội thoại nhập vai và AI luyện nói.

- Tải bản Windows: mục **Releases** → `JEnglish.exe`. App tự kiểm tra bản mới khi mở.
- Bản web offline: `JEnglish.html`.

## Build
```
python3 src/build.py                     # tạo JEnglish.html
cd windows/go-src && cp ../../JEnglish.html index.html && cp ../../src/VERSION .
GOOS=windows GOARCH=amd64 go build -ldflags "-H windowsgui -s -w" -o JEnglish.exe .
```
Phát hành: sửa `src/VERSION`, rồi `git tag vX.Y.Z && git push --tags` → GitHub Actions build và tạo Release.
