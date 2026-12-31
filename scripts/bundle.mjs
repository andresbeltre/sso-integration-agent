#!/usr/bin/env node
// Bundles the two commands into dist/bin so they start fast. fast-xml-parser and the Anthropic SDK
// stay external: users then get their security fixes without a new release of these packages.
// Also writes the plugin's server: one self-contained file, committed, so the plugin needs no npx or network.
import { existsSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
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

// Where Node would find `dep` from the package in `fromDir`: its own node_modules, then each parent's.
// Works for npm's flat layout and pnpm's nested one (node_modules/.pnpm/<pkg>@<v>/node_modules/<dep>).
function findPackage(fromDir, dep) {
  for (let dir = join(root, fromDir); dir.startsWith(root); dir = dirname(dir)) {
    const candidate = join(dir, "node_modules", dep);
    if (existsSync(join(candidate, "package.json"))) return relative(root, realpathSync(candidate));
    if (dir === root) break;
  }
  throw new Error(`${dep}: not found from ${fromDir}`);
}

function licences(inputs) {
  const dirs = new Set(
    Object.keys(inputs).flatMap((f) => /^(.*node_modules\/(?:@[^/]+\/)?[^/]+)\//.exec(f)?.[1] ?? []),
  );
  // fast-xml-parser's main file already contains its own dependencies
  const inFxp = new Set();
  const addDeps = (d) => {
    for (const dep of Object.keys(JSON.parse(readFileSync(join(root, d, "package.json"), "utf8")).dependencies ?? {})) {
      const dir = findPackage(d, dep);
      if (!inFxp.has(dir)) inFxp.add(dir), dirs.add(dir), addDeps(dir);
    }
  };
  const fxp = [...dirs].find((d) => d.endsWith("node_modules/fast-xml-parser"));
  if (fxp) addDeps(fxp);
  const entries = [...dirs].map((d) => {
    const dir = join(root, d);
    const { name, version, license, author } = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
    const file = readdirSync(dir).find((f) => /^licen[cs]e/i.test(f));
    if (!file && inFxp.has(d)) return { name, text: `${name} ${version} (${license})\n\nThe package has no licence file. Author: ${author?.name ?? author ?? "not stated"}\n` };
    if (!file) throw new Error(`${name}: no licence file to include`);
    return { name, text: `${name} ${version} (${license})\n\n${readFileSync(join(dir, file), "utf8").trim()}\n` };
  });
  // Sorted by package name, so the file reads the same whatever the install layout.
  return entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0)).map((e) => e.text);
}

// core loads fast-xml-parser through createRequire, which esbuild can't follow; make it a plain require.
const inlineXmlParser = {
  name: "inline-xml-parser",
  setup(b) {
    b.onLoad({ filter: /core[\\/]dist[\\/]parsers[\\/]xml\.js$/ }, ({ path }) => {
      const source = readFileSync(path, "utf8");
      const contents = source.replace('load("fast-xml-parser")', 'require("fast-xml-parser")');
      if (contents === source) throw new Error(`${path}: fast-xml-parser is loaded another way now; update this script`);
      return { contents };
    });
  },
};

const options = {
  absWorkingDir: root,
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node20",
  plugins: [withoutAjv],
  banner: { js: 'import { createRequire as __createRequire } from "node:module"; const require = __createRequire(import.meta.url);' },
  metafile: true,
  logLevel: "warning",
};

const writeLicences = (dir, { inputs }) =>
  writeFileSync(join(dir, "THIRD_PARTY_LICENSES.txt"), licences(inputs).join(`\n${"-".repeat(72)}\n\n`));

const only = process.argv[2]; // "cli" or "mcp"; both by default
for (const [pkg, entry] of [["cli", "index"], ["mcp", "stdio"]]) {
  if (only && only !== pkg) continue;
  const from = join(root, "packages", pkg, "dist", `${entry}.js`);
  if (!existsSync(from)) throw new Error(`${from} is missing; run tsc -b first`);
  const outdir = join(root, "packages", pkg, "dist/bin");
  rmSync(outdir, { recursive: true, force: true });
  const { metafile } = await build({ ...options, entryPoints: [from], outdir, splitting: true, external: ["fast-xml-parser", "@anthropic-ai/sdk"] });
  writeLicences(outdir, metafile);
}

if (only !== "cli") {
  const outdir = join(root, "plugins/claude-code/server");
  const from = join(root, "packages/mcp/dist/stdio.js");
  const { metafile } = await build({ ...options, entryPoints: [from], outfile: join(outdir, "stdio.mjs"), plugins: [withoutAjv, inlineXmlParser] });
  writeLicences(outdir, metafile);
}
