#!/usr/bin/env bash
# Packs @sso-integration-agent/core, /cli and /mcp with pnpm, installs the tarballs into a
# fresh project with npm (as users do), and smoke-tests them. Never publishes; never calls the API.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PACK_DIR="$(mktemp -d)"
PROJ_DIR="$(mktemp -d)"
trap 'rm -rf "$PACK_DIR" "$PROJ_DIR"' EXIT

cd "$ROOT"
pnpm build

# The plugin ships a committed copy of the server; the build above just rewrote it.
if [ -n "$(git status --porcelain -- plugins/claude-code/server)" ]; then
  echo "FAIL: plugins/claude-code/server is out of date; commit the rebuilt files" >&2
  exit 1
fi

for pkg in core cli mcp; do
  (cd "packages/$pkg" && pnpm pack --pack-destination "$PACK_DIR" >/dev/null)
done
CORE_TGZ="$(ls "$PACK_DIR"/sso-integration-agent-core-*.tgz)"
CLI_TGZ="$(ls "$PACK_DIR"/sso-integration-agent-cli-*.tgz)"
MCP_TGZ="$(ls "$PACK_DIR"/sso-integration-agent-mcp-*.tgz)"

for tgz in "$CORE_TGZ" "$CLI_TGZ" "$MCP_TGZ"; do
  LISTING="$PACK_DIR/listing.txt"
  tar -tzf "$tgz" > "$LISTING"   # set -e fails the script if tar fails
  if grep -E '^package/(src|tests)/' "$LISTING" >/dev/null; then
    echo "FAIL: $tgz contains src/ or tests/" >&2
    exit 1
  fi
  if tar -xzOf "$tgz" package/package.json | grep -q '"workspace:'; then
    echo "FAIL: $tgz still says workspace: in package.json" >&2
    exit 1
  fi
done

cd "$PROJ_DIR"
npm init -y >/dev/null
npm install --no-audit --no-fund --prefer-offline "$CORE_TGZ" "$CLI_TGZ" "$MCP_TGZ"

HELP_OUT="$(npx --no-install sso-integration-agent --help)"
echo "$HELP_OUT" | grep -q "sso-integration-agent"

node --input-type=module -e 'import { TOOL_DEFINITIONS, executeTool } from "@sso-integration-agent/core"; const names = TOOL_DEFINITIONS.map((t) => t.name); if (TOOL_DEFINITIONS.length < 10 || !names.includes("triage_error") || !names.includes("collect_evidence_instructions")) process.exit(1); const r = await executeTool("lookup_error_code", { code: "AADSTS50105" }); if (!r.success) process.exit(1); const t = await executeTool("triage_error", { error_code: "AADSTS50105" }); if (!t.success || t.data.match !== "exact") process.exit(1);'

test -f node_modules/@sso-integration-agent/core/dist/index.d.ts

test -x node_modules/.bin/sso-integration-agent-mcp
TOOL_COUNT="$(node --input-type=module -e 'import { TOOL_DEFINITIONS } from "@sso-integration-agent/core"; console.log(TOOL_DEFINITIONS.length)')"
node "$ROOT/scripts/mcp-roundtrip.mjs" node_modules/.bin/sso-integration-agent-mcp "$TOOL_COUNT"

echo "PACK CHECK PASSED"
