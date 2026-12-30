#!/bin/sh
# Bundles the 3D concept landing pages (concepts/src) into concepts/dist. Three.js lands in one shared chunk.
# After a visual change, also run: python3 -m http.server 8000 & node tools/concept_stills.js
cd "$(dirname "$0")/.." || exit 1
rm -rf concepts/dist
npx --yes esbuild@0.25.12 concepts/src/taal.js concepts/src/dakiya.js concepts/src/chuski.js --bundle --splitting --minify --format=esm --target=es2020 \
  --alias:three=./play/3d/vendor/three.module.js --alias:three/addons=./play/3d/vendor/jsm \
  --legal-comments=none --banner:js='/* Built by tools/build_concepts.sh from concepts/src. Includes Three.js (MIT, threejs.org). */' \
  --outdir=concepts/dist
