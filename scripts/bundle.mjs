#!/usr/bin/env node
// Bundles the two commands into dist/bin so they start fast. fast-xml-parser and the Anthropic SDK
// stay external: users then get their security fixes without a new release of these packages.
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// The MCP SDK loads Ajv only to check elicitation replies, which this server never asks for.
const withoutAjv = {
  name: "without-ajv",
  setup(b) {
    b.onResolve({ filter: /\/validation\/ajv-provider\.js$/ }, () => ({ path: "ajv-provider", namespace: "stub" }));
    b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({
      contents: 'export class AjvJsonSchemaValidator { getValidator() { throw new Error("elicitation is not supported"); } }',
    }));
  },
};

function licences(inputs) {
  const dirs = new Set(
    Object.keys(inputs).flatMap((f) => /^(.*node_modules\/(?:@[^/]+\/)?[^/]+)\//.exec(f)?.[1] ?? []),
  );
  return [...dirs].sort().map((d) => {
    const dir = join(root, d);
    const { name, version, license } = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
    const file = readdirSync(dir).find((f) => /^licen[cs]e/i.test(f));
    if (!file) throw new Error(`${name}: no licence file to include`);
    return `${name} ${version} (${license})\n\n${readFileSync(join(dir, file), "utf8").trim()}\n`;
  });
}

const only = process.argv[2]; // "cli" or "mcp"; both by default
for (const [pkg, entry] of [["cli", "index"], ["mcp", "stdio"]]) {
  if (only && only !== pkg) continue;
  const from = join(root, "packages", pkg, "dist", `${entry}.js`);
  if (!existsSync(from)) throw new Error(`${from} is missing; run tsc -b first`);
  const outdir = join(root, "packages", pkg, "dist/bin");
  rmSync(outdir, { recursive: true, force: true });
  const { metafile } = await build({
    absWorkingDir: root,
    entryPoints: [from],
    outdir,
    bundle: true,
    splitting: true,
    platform: "node",
    format: "esm",
    target: "node20",
    external: ["fast-xml-parser", "@anthropic-ai/sdk"],
    plugins: [withoutAjv],
    banner: { js: 'import { createRequire as __createRequire } from "node:module"; const require = __createRequire(import.meta.url);' },
    metafile: true,
    logLevel: "warning",
  });
  writeFileSync(join(outdir, "THIRD_PARTY_LICENSES.txt"), licences(metafile.inputs).join(`\n${"-".repeat(72)}\n\n`));
}
