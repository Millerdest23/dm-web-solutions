#!/usr/bin/env bash
# Build the TanStack Start app and emit Nitro's Vercel Build Output API bundle.
# go-live.sh deploys this directory with: bunx vercel deploy --prebuilt
set -euo pipefail
cd "$(dirname "$0")"
umask 002

bun install
bun run build

# TanStack Start renders the document shell from the Nitro function. Vite also
# copies the root index.html into Nitro's static directory; leaving that file
# there makes Vercel's filesystem route serve the unhydrated Vite shell before
# the function can render the app (and therefore emits no asset tags). Keep
# static assets, but let the function own the document routes.
rm -f .vercel/output/static/index.html

# Fail early if the Nitro Vercel preset did not emit a function route or if the
# static Vite shell would shadow the function.
test -f .vercel/output/config.json
test -f .vercel/output/functions/__server.func/.vc-config.json
test -f .vercel/output/functions/__server.func/index.mjs
test ! -e .vercel/output/static/index.html
echo "done -> .vercel/output ready for: bunx vercel deploy --prebuilt"
