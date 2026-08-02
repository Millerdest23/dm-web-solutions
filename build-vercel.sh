#!/usr/bin/env bash
# Build the TanStack Start app and emit Nitro's Vercel Build Output API bundle.
# go-live.sh deploys this directory with: bunx vercel deploy --prebuilt
set -euo pipefail
cd "$(dirname "$0")"
umask 002

bun install
bun run build

# Fail early if the Nitro Vercel preset did not emit a function route.
test -f .vercel/output/config.json
test -f .vercel/output/functions/__server.func/.vc-config.json
test -f .vercel/output/functions/__server.func/index.mjs
echo "done -> .vercel/output ready for: bunx vercel deploy --prebuilt"
