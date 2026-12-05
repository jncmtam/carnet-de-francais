#!/bin/bash
# Build "Carnet de français.app" (universal: Apple Silicon + Intel) từ trang web ở thư mục gốc repo.
# Dùng: macos/build.sh   →   macos/build/Carnet de français.app  (+ file .zip để chia sẻ)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; ROOT="$(dirname "$HERE")"
OUT="$HERE/build"; APP="$OUT/Carnet de français.app"; C="$APP/Contents"
rm -rf "$APP" "$OUT/obj"; mkdir -p "$C/MacOS" "$C/Resources/site" "$OUT/obj"

echo "→ Biên dịch Swift (arm64 + x86_64)"
for arch in arm64 x86_64; do
  swiftc -O -target "$arch-apple-macos12.0" -framework AppKit -framework WebKit \
    "$HERE/Sources/main.swift" -o "$OUT/obj/Carnet-$arch"
done
lipo -create "$OUT/obj/Carnet-arm64" "$OUT/obj/Carnet-x86_64" -output "$C/MacOS/Carnet"

echo "→ Chép trang web vào gói"
cp "$ROOT/index.html" "$ROOT/app.js" "$C/Resources/site/"
cp -R "$ROOT/data" "$C/Resources/site/data"
cp "$HERE/Resources/Info.plist" "$C/Info.plist"

echo "→ Tạo biểu tượng"
ICONSET="$OUT/obj/AppIcon.iconset"; mkdir -p "$ICONSET"
for s in 16 32 128 256 512; do
  sips -z $s $s "$HERE/Resources/icon-1024.png" --out "$ICONSET/icon_${s}x${s}.png" >/dev/null
  d=$((s*2)); sips -z $d $d "$HERE/Resources/icon-1024.png" --out "$ICONSET/icon_${s}x${s}@2x.png" >/dev/null
done
iconutil -c icns "$ICONSET" -o "$C/Resources/AppIcon.icns"

echo "→ Ký ad-hoc"
codesign --force --deep --sign - "$APP"
rm -rf "$OUT/obj"
( cd "$OUT" && rm -f "Carnet-de-francais-macOS.zip" && ditto -c -k --keepParent "Carnet de français.app" "Carnet-de-francais-macOS.zip" )
echo "✓ Xong: $APP"
