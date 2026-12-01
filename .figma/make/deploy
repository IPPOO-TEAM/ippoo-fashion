#!/usr/bin/env bash
set -euo pipefail

pnpm run build
[[ -f "dist/index.html" ]] || {
  echo "Expected build output at dist/index.html" >&2
  exit 1
}
figma make deploy --build-dir "dist"
