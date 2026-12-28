#!/usr/bin/env bash
# Đóng gói APK bằng công cụ gốc của Android SDK (không dùng Gradle). "debug" ra thêm bản kiểm thử, ký bằng khóa tạm.
set -euo pipefail
cd "$(dirname "$0")/.."
sdk="${ANDROID_HOME:?Cần ANDROID_HOME}"
bt="$sdk/build-tools/$(ls "$sdk/build-tools" | grep -E '^[0-9.]+$' | sort -V | tail -1)"
jar="$sdk/platforms/android-35/android.jar"
ver="$(tr -d '[:space:]' < src/VERSION)"
IFS=. read -r a b c <<< "$ver"
python3 src/build.py > /dev/null
out=dist-android; rm -rf "$out"; mkdir -p "$out/classes" "$out/dex" "$out/assets"
cp JEnglish.html "$out/assets/"

javac -encoding UTF-8 -Xlint:-options -source 17 -target 17 -cp "$jar" -d "$out/classes" android/java/vn/jenglish/app/*.java
"$bt/d8" --release --min-api 26 --lib "$jar" --output "$out/dex" $(find "$out/classes" -name '*.class')
"$bt/aapt2" compile --dir android/res -o "$out/res.zip"
pack() { # tên, manifest, cờ thêm
  "$bt/aapt2" link -o "$out/raw.apk" -I "$jar" --manifest "$2" -A "$out/assets" --min-sdk-version 26 --target-sdk-version 35 \
    --version-code "$((a * 10000 + b * 100 + c))" --version-name "$ver" ${3:-} "$out/res.zip"
  (cd "$out/dex" && zip -q ../raw.apk classes.dex)
  "$bt/zipalign" -f -p 4 "$out/raw.apk" "$out/$1"; rm "$out/raw.apk"
}
pack "JEnglish-$ver-chua-ky.apk" android/AndroidManifest.xml
if [ "${1:-}" = debug ]; then
  # Bản kiểm thử được phép http để lấy bản cập nhật giả từ máy chạy thử.
  sed 's/usesCleartextTraffic="false"/usesCleartextTraffic="true"/' android/AndroidManifest.xml > "$out/AndroidManifest.xml"
  pack thu.apk "$out/AndroidManifest.xml" --debug-mode
  keytool -genkeypair -keystore "$out/thu.jks" -storepass kiemthu -alias a -keyalg RSA -keysize 2048 -validity 30 -dname CN=thu 2>/dev/null
  "$bt/apksigner" sign --ks "$out/thu.jks" --ks-pass pass:kiemthu "$out/thu.apk"
  "$bt/apksigner" sign --ks "$out/thu.jks" --ks-pass pass:kiemthu --out "$out/thu-release.apk" "$out/JEnglish-$ver-chua-ky.apk"
fi
ls -l "$out"/*.apk
