#!/bin/sh
# Bundles play/3d/hero-desk.js and the parts of the vendored Three.js it uses into assets/js/hero3d.js.
# Run after changing hero-desk.js, desk-model.js or studio.js, then run tools/hero3d_stills.js if the look
# changed, and tools/build_pages.py to refresh the page. Needs Node.
cd "$(dirname "$0")/.." || exit 1
npx --yes esbuild@0.25.12 play/3d/hero-desk.js --bundle --minify --format=esm --target=es2020 \
  --alias:three=./play/3d/vendor/three.module.js --alias:three/addons=./play/3d/vendor/jsm \
  --legal-comments=none --banner:js='/* Built by tools/build_hero3d.sh from play/3d/hero-desk.js. Includes Three.js (MIT, threejs.org). */' \
  --outfile=assets/js/hero3d.js
