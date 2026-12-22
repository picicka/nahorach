#!/bin/sh
# Postaví pixelovou grafiku a zkopíruje ji do ../img (ikony aplikace zvětší bez vyhlazení).
set -e
cd "$(dirname "$0")"
node "${PXL:-$HOME/.claude/skills/pxl-pixel-art/bin/pxl.js}" build nahorach.px.js "$@"
mkdir -p ../img
cp out/sprites/*.png ../img/
cp out/scenes/pozadi.png out/scenes/nemocnice.png ../img/
cp out/anims/*.png ../img/
# rastr stmívání po snímcích (dlaždice se musí opakovat, pás to neumí)
rm ../img/stmivani.png
magick out/anims/stmivani.png -crop 8x8 +repage ../img/stm_%d.png
rm ../img/stm_0.png ../img/stm_7.png
for s in 180 192 512; do magick out/scenes/ikona.png -filter point -resize ${s}x${s} ../img/ikona-$s.png; done
cp out/scenes/ikona.png ../img/ikona-32.png
# náhled pro sdílení odkazu
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=1200,630 --virtual-time-budget=2000 \
  --screenshot="$PWD/../img/og.png" "file://$PWD/og.html" 2>/dev/null
