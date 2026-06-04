#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
OV=ov

# overlays: id start end
read -r -d '' SPEC <<'EOF' || true
A1 0.4 5.9
A2 6.3 8.9
B1 9.9 14.2
c1 0.2 1.7
c2 1.86 3.15
c3 3.29 5.95
c4 6.33 7.35
c5 7.45 9.25
c6 9.69 11.0
c7 11.0 12.3
c8 12.5 14.2
EOF

FILTER=$(python3 - "$SPEC" <<'PY'
import sys
spec=[l.split() for l in sys.argv[1].strip().splitlines()]
parts=[]
labels=[]
for idx,(_id,s,e) in enumerate(spec):
    s=float(s); e=float(e); inp=idx+2; out=e-0.3
    parts.append(f"[{inp}]format=rgba,fade=t=in:st={s}:d=0.3:alpha=1,fade=t=out:st={out:.2f}:d=0.3:alpha=1[f{idx}]")
prev="0:v"
chain=[]
for idx,(_id,s,e) in enumerate(spec):
    nl=f"v{idx}"
    chain.append(f"[{prev}][f{idx}]overlay=enable='between(t,{float(s)},{float(e)})'[{nl}]")
    prev=nl
print(";".join(parts+chain)+f";[{prev}]format=yuv420p[v]")
PY
)

ARGS=(-y -i base.mp4 -i gen/vo.mp3)
for id in A1 A2 B1 c1 c2 c3 c4 c5 c6 c7 c8; do ARGS+=(-i "$OV/$id.png"); done

ffmpeg -v error "${ARGS[@]}" -filter_complex "$FILTER" \
  -map "[v]" -map 1:a \
  -c:v libx264 -profile:v high -level 4.2 -pix_fmt yuv420p -r 30 -crf 19 -preset medium \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest_to_longest 0 \
  final.mp4
echo "FINAL:"; ffprobe -v error -show_entries format=duration:stream=codec_name,width,height -of default=nw=1 final.mp4
