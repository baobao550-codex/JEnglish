# JEnglish

App học tiếng Anh cho người Việt: lộ trình A1–C1, Phát âm, TOEIC, IELTS, lịch học 2027 (90 phút/ngày), hội thoại nhập vai và AI luyện nói.

- Tải bản Windows: mục **Releases** → `JEnglish.exe`. App tự kiểm tra bản mới khi mở.
- Máy tính bảng, điện thoại Android 8 trở lên: APK dựng bằng `android/build.sh` (vỏ Java mỏng bọc `JEnglish.html`). App tự tải `JEnglish.html` của bản phát hành mới nhất, nên không phải cài lại APK mỗi lần cập nhật.
- Bản web offline: `JEnglish.html`.
- Đồng bộ: `src/sync.js`, đăng nhập bằng tài khoản JLife, dữ liệu ở bảng `jenglish_data` (`supabase/jenglish_data.sql`).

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

## Android
`android/build.sh` cần `ANDROID_HOME`, ra `dist-android/JEnglish-<version>-chua-ky.apk`; ký bằng `apksigner` với khóa của JEnglish. Khóa không nằm trong kho này; APK sau phải ký cùng khóa mới cài đè được. Workflow "Android" dựng và chạy thử trên máy ảo, để file ở bản nháp `android-nhap`.
Khi `JEnglish.html` cần vỏ Android mới hơn, tăng `Updater.SHELL` và thẻ `je-shell` trong `src/build.py`: app cũ sẽ mời người dùng tải APK mới.
