# JEnglish

App học tiếng Anh cho người Việt: lộ trình A1–C1, Phát âm, TOEIC, IELTS, lịch học 2027 (90 phút/ngày), hội thoại nhập vai và AI luyện nói.

- Tải bản Windows: mục **Releases** → `JEnglish.exe`. App tự kiểm tra bản mới khi mở.
- Bản web offline: `JEnglish.html`.

## Nội dung
52 bài chính (A1 8, A2 10, B1 12, B2 12, C1 10), 12 bài TOEIC, 12 bài IELTS, 52 đề Writing Task 2: đủ 42 tuần học bài mới và 10 tuần củng cố của lịch 2027.
Bài học nằm trong `src/data*.js`. Sau khi sửa, chạy `node src/check.js` để kiểm tra định dạng và đáp án.

## Build
```
python3 src/build.py                     # tạo JEnglish.html
cd windows/go-src && cp ../../JEnglish.html index.html && cp ../../src/VERSION .
GOOS=windows GOARCH=amd64 go build -ldflags "-H windowsgui -s -w" -o JEnglish.exe .
```
Phát hành: sửa `src/VERSION`, rồi `git tag vX.Y.Z && git push --tags` → GitHub Actions build và tạo Release.
