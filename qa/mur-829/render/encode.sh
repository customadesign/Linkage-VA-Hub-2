#!/usr/bin/env bash
# Assemble captured frames + VO into final 1080p H.264/AAC mp4.
set -euo pipefail
cd "$(dirname "$0")/../../.."   # repo root
FR=qa/mur-829/render/frames
VO=qa/mur-829/gen/vo.mp3
OUT=qa/mur-829/render/bookkeeping-accounting-promo.mp4

ffmpeg -y -framerate 30 -i "$FR/f%04d.jpg" -i "$VO" \
  -map 0:v -map 1:a \
  -c:v libx264 -pix_fmt yuv420p -profile:v high -level 4.2 -crf 18 -preset medium \
  -c:a aac -b:a 192k -ar 48000 \
  -shortest -movflags +faststart \
  "$OUT"
echo "WROTE $OUT"
ffprobe -v error -show_entries format=duration,bit_rate:stream=codec_name,codec_type,width,height -of default=noprint_wrappers=1 "$OUT"
