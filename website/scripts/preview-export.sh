#!/usr/bin/env bash
# Build a static, relative-path copy of the whole site in preview-dist/ for sharing as a hosted preview.
# Every page is exported; internal links are rewritten to relative .html paths, and a small click
# handler does full page loads (the Next client router expects to own absolute routes).
set -euo pipefail
cd "$(dirname "$0")/.."
cp src/components/Footer.tsx /tmp/Footer.tsx.bak
trap 'cp /tmp/Footer.tsx.bak src/components/Footer.tsx' EXIT
sed -i 's/^  "use cache";$//' src/components/Footer.tsx   # cacheComponents is off in export mode
rm -rf out preview-dist
PREVIEW_EXPORT=1 npx next build >/dev/null
mkdir -p preview-dist
cp out/favicon.ico preview-dist/
cp -r out/_next preview-dist/nx
find preview-dist/nx -name '_*' -delete
python3 scripts/relink.py out preview-dist
echo "preview-dist ready: $(find preview-dist -name '*.html' | wc -l) pages, $(find preview-dist -type f | wc -l) files"
