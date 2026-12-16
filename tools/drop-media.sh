#!/bin/zsh
# Make a short GIF + MP4 of each effect added in today's release, for social posts.
# Usage: tools/drop-media.sh id1 id2 ...   -> sell/drops/YYYY-MM-DD/<id>.gif|.mp4
set -e
R=${0:A:h:h}; D=$(TZ=Asia/Ho_Chi_Minh date +%F); OUT="$R/sell/drops/$D"; mkdir -p "$OUT"
for id in "$@"; do
  f=$(ls "$R"/sell/pack/effects/*-"$id".html 2>/dev/null | head -1)
  [[ -z $f ]] && { echo "no pack file for $id"; continue; }
  T=$(mktemp -d)
  POKE=1 node "$R/tools/capture.mjs" "$f" "$T" 5 15 >/dev/null
  ffmpeg -v error -y -framerate 15 -i "$T/f%04d.png" -vf "crop=420:420:430:150,scale=600:600,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer" -loop 0 "$OUT/$id.gif"
  ffmpeg -v error -y -framerate 15 -i "$T/f%04d.png" -vf "crop=420:420:430:150,scale=1080:1080:flags=lanczos,format=yuv420p" -c:v libx264 -crf 20 "$OUT/$id.mp4"
  rm -rf "$T"; echo "$OUT/$id.gif"
done
