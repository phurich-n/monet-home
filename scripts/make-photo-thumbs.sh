#!/usr/bin/env bash
# สร้างภาพย่อ 480/800 px ของรูปแกลเลอรี (ต้นฉบับเก็บไว้ให้ lightbox) ด้วย ffmpeg
# -map_metadata -1 ตัด EXIF/GPS ทิ้ง (กติกาความเป็นส่วนตัวของโมเน่)
set -euo pipefail
cd "$(dirname "$0")/../public/photos"
for f in monet-*.webp; do
  case "$f" in *-480.webp | *-800.webp) continue ;; esac
  base="${f%.webp}"
  for w in 480 800; do
    ffmpeg -y -loglevel error -i "$f" -vf "scale=${w}:-2" -map_metadata -1 -c:v libwebp -quality 80 "${base}-${w}.webp"
  done
done
