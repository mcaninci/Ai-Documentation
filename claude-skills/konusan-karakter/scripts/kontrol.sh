#!/bin/bash
# kontrol.sh <karakter-klasoru> <cikti.jpg> : tüm pozlar yan yana + 100 px ızgaralı taban (rig ölçmek için)
set -e; K="$1"; OUT="$2"; T=$(mktemp -d); i=0
for f in notr-kapali poz-aciklama poz-parmak poz-gogus poz-onay poz-dusun poz-telefon goz-kapali; do
  ffmpeg -loglevel error -y -f lavfi -i color=0xEEEDE7:s=1024x1024 -i "$K/$f.png" -filter_complex "overlay,scale=384:384" -frames:v 1 "$T/$i.png"; i=$((i+1)); done
ffmpeg -loglevel error -y -i "$T/%d.png" -vf tile=4x2 -frames:v 1 "$OUT"
ffmpeg -loglevel error -y -f lavfi -i color=0xEEEDE7:s=1024x1024 -i "$K/notr-kapali.png" -filter_complex "overlay,drawgrid=w=100:h=100:t=1:c=red@0.6" -frames:v 1 "${OUT%.*}-izgara.jpg"
rm -rf "$T"; echo "$OUT ve ${OUT%.*}-izgara.jpg"
