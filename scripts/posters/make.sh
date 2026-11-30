#!/bin/sh
# Makes and checks the posters: scripts/posters/make.sh ar ti so
#   1. gen.tsx    HTML with the app's own texts, and out/lijst.tsv (file, QR name, link)
#   2. qr.swift   a QR code per link (macOS: CoreImage)
#   3. render.ts  A4 PDFs
#   4. checks     no fallback font (a missing glyph shows as an empty box), every QR read
#                 back from the printed PDF gives its link, and check-text.ts reads every
#                 app string back out of the PDF
# Needs macOS (swift) and poppler (pdffonts, pdftoppm): brew install poppler.
set -eu
cd "$(dirname "$0")/../.."
HERE=scripts/posters
OUT=$HERE/out
LANGS=${*:-ar ti so}

npx tsx $HERE/gen.tsx $LANGS
mkdir -p $OUT/qr $OUT/check
cut -f3,4 $OUT/lijst.tsv | while IFS="$(printf '\t')" read -r name url; do
  swift $HERE/qr.swift "$url" "$OUT/qr/$name.svg" >/dev/null
done
npx tsx $HERE/render.ts $LANGS

fail=0
while IFS="$(printf '\t')" read -r lang file name url; do
  pdf="$OUT/$lang/$file.pdf"
  fonts=$(pdffonts "$pdf" | tail -n +3 | awk '{print $1}' | sed 's/^[A-Z]*+//' | sort -u | tr '\n' ' ')
  if echo "$fonts" | grep -q -i "LastResort"; then echo "FOUT tofu: $file ($fonts)"; fail=1; fi
  pdftoppm -r 150 -png -singlefile "$pdf" "$OUT/check/$name"
  read_back=$(swift $HERE/scan.swift "$OUT/check/$name.png" | sed 's/^QR: //')
  if [ "$read_back" = "$url" ]; then echo "ok  $file  QR → $url  fonts: $fonts"
  else echo "FOUT QR: $file gelezen '$read_back', verwacht '$url'"; fail=1; fi
done < $OUT/lijst.tsv
npx tsx $HERE/check-text.ts || fail=1
exit $fail
