import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { VERSION } from "../src/version.js";

const read = (rel: string) => readFileSync(new URL(rel, import.meta.url), "utf8");
const manifest = (pkg: string) => JSON.parse(read(`../../${pkg}/package.json`));
const deps = (pkg: string) => Object.keys(manifest(pkg).dependencies).sort();

it("package dependencies, version and transport boundaries hold", () => {
  expect(deps("core")).toEqual(["fast-xml-parser"]);
  // The bundles keep fast-xml-parser and the Anthropic SDK external, so they must be declared.
  expect(deps("mcp")).toEqual(["@modelcontextprotocol/sdk", "@sso-integration-agent/core", "fast-xml-parser"]);
  expect(deps("cli")).toEqual(expect.arrayContaining(["@anthropic-ai/sdk", "fast-xml-parser"]));
  // All packages and the plugin release together. mcp and cli take core from this workspace;
  // pnpm writes core's exact version into each when it packs them.
  for (const pkg of ["mcp", "cli"]) {
    expect(manifest(pkg).version, pkg).toBe(VERSION);
    expect(manifest(pkg).dependencies["@sso-integration-agent/core"], pkg).toBe("workspace:*");
  }
  expect(manifest("core").version).toBe(VERSION);
  expect(JSON.parse(read("../../../plugins/claude-code/.claude-plugin/plugin.json")).version).toBe(VERSION);
  const src = read("../src/server.ts");
  expect(src).not.toContain("stdio");
  expect(src).not.toContain("streamableHttp");
});
