#!/usr/bin/env bash
# Produce a Vercel Build Output API bundle (.vercel/output) for this site, then
# deploy it with:  bunx vercel deploy --prebuilt
#
# Why Build Output API instead of Vercel's Vite/framework detection or Nitro:
#  - TanStack Start emits a host-agnostic fetch handler (dist/server/server.js)
#    that renders the full document shell and injects the client asset tags
#    (<script>/<link> into /assets/*) via its client manifest.
#  - The installed TanStack Start version ships NO Nitro integration, so a Nitro
#    Vercel preset emits a generic server whose only renderer is the raw Vite
#    shell (index.html) — no SSR, no asset tags. That is the empty-shell bug.
#  - So we assemble the Build Output API ourselves: static client assets served
#    from .vercel/output/static, and the SSR handler bundled into one
#    self-contained render.func (deps + dynamic ./assets chunks inlined).
#    vercel-entry.ts adapts Vercel's Node (req,res) launcher to the fetch handler.
set -euo pipefail
cd "$(dirname "$0")"
umask 002

echo "[1/3] vite build"
bun install
bun run build

echo "[2/3] assemble .vercel/output (Build Output API v3)"
rm -rf .vercel/output
mkdir -p .vercel/output/functions/render.func
cp -R dist/client .vercel/output/static
rm -f .vercel/output/static/index.html   # SSR owns "/", not a static shell

echo "[3/3] bundle SSR handler + deps into the render function"
bun build vercel-entry.ts --target node \
  --outfile .vercel/output/functions/render.func/index.mjs

cat > .vercel/output/functions/render.func/.vc-config.json <<'JSON'
{ "runtime": "nodejs22.x", "handler": "index.mjs", "launcherType": "Nodejs", "supportsResponseStreaming": true }
JSON
cat > .vercel/output/config.json <<'JSON'
{ "version": 3, "routes": [ { "handle": "filesystem" }, { "src": "/(.*)", "dest": "/render" } ] }
JSON

# Fail early if the bundle is incomplete or a static shell would shadow SSR.
test -f .vercel/output/config.json
test -f .vercel/output/functions/render.func/.vc-config.json
test -f .vercel/output/functions/render.func/index.mjs
test ! -e .vercel/output/static/index.html
echo "done -> .vercel/output ready for: bunx vercel deploy --prebuilt"
