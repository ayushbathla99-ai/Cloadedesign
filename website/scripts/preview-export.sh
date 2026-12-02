#!/usr/bin/env bash
# Build a static, relative-path copy of the site in preview-dist/ for sharing as a hosted preview.
set -euo pipefail
cd "$(dirname "$0")/.."
cp src/components/Footer.tsx /tmp/Footer.tsx.bak
trap 'cp /tmp/Footer.tsx.bak src/components/Footer.tsx' EXIT
sed -i 's/^  "use cache";$//' src/components/Footer.tsx   # cacheComponents is off in export mode
rm -rf out preview-dist
PREVIEW_EXPORT=1 npx next build >/dev/null
mkdir -p preview-dist
cp out/index.html out/favicon.ico preview-dist/
cp -r out/_next preview-dist/nx
find preview-dist -name '_*' -delete
grep -rl '/_next/' preview-dist | xargs sed -i 's#\([("'"'"'= ]\)/_next/#\1./nx/#g'
echo "preview-dist ready: $(find preview-dist -type f | wc -l) files"
