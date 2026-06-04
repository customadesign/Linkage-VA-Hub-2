#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
G=gen; C=clips; mkdir -p "$C"
FPS=30
# Ken Burns helper: $1 src  $2 out  $3 dur(s)  $4 zoomEnd  $5 yBias(px on 2400 canvas)
kb(){
  local src=$1 out=$2 dur=$3 zend=$4 ybias=$5
  local frames=$(python3 -c "print(int(round($dur*$FPS)))")
  ffmpeg -v error -y -loop 1 -i "$src" -t "$dur" -r $FPS \
    -filter_complex "scale=2400:2400:flags=lanczos,setsar=1,\
zoompan=z='min(1.0+($zend-1.0)*on/$frames,$zend)':d=$frames:\
x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)+$ybias':s=1920x1080:fps=$FPS,\
format=yuv420p" -c:v libx264 -crf 16 -preset medium "$out"
}

kb "$G/va-tickets.png" "$C/a1.mp4" 3.6 1.09 -40
kb "$G/va-chat.png"    "$C/a2.mp4" 3.6 1.09 -10
kb "$G/poster-01.png"  "$C/a3.mp4" 3.6 1.10 -60
kb "$G/cert-bg.png"    "$C/b.mp4"  6.0 1.10 0

# end card (static hold)
ffmpeg -v error -y -loop 1 -i ../endcard/endcard.png -t 2.0 -r $FPS \
  -filter_complex "scale=1920:1080,setsar=1,format=yuv420p" -c:v libx264 -crf 16 -preset medium "$C/c.mp4"

# xfade chain: a1->a2->a3 (segA), then segB, then segC
D=0.6
ffmpeg -v error -y -i "$C/a1.mp4" -i "$C/a2.mp4" -i "$C/a3.mp4" \
  -filter_complex "[0][1]xfade=transition=fade:duration=$D:offset=3.0[x1];\
[x1][2]xfade=transition=fade:duration=$D:offset=6.0[segA]" \
  -map "[segA]" -c:v libx264 -crf 16 -preset medium "$C/segA.mp4"

# segA dur = 3.6*3 - 0.6*2 = 9.6 ; segB=6.0 ; segC=2.0
ffmpeg -v error -y -i "$C/segA.mp4" -i "$C/b.mp4" -i "$C/c.mp4" \
  -filter_complex "[0][1]xfade=transition=fade:duration=$D:offset=9.0[t1];\
[t1][2]xfade=transition=fade:duration=$D:offset=14.4[base]" \
  -map "[base]" -c:v libx264 -crf 16 -preset medium base.mp4

echo "BASE built:"; ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 base.mp4
