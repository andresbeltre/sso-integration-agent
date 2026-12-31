#!/usr/bin/env node
// Stops npm (or yarn) from installing, packing or publishing this repo.
// mcp and cli depend on core with "workspace:*". pnpm swaps that for core's real
// version when it packs; npm would ship the literal text and break installs for users.
const agent = process.env.npm_config_user_agent ?? "";
if (!agent.startsWith("pnpm/")) {
  console.error(
    "This repo uses pnpm. Run `corepack enable` once, then `pnpm install`, `pnpm build` and `pnpm -r publish`.",
  );
  process.exit(1);
}
