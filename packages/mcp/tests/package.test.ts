import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { VERSION } from "../src/version.js";

const read = (rel: string) => readFileSync(new URL(rel, import.meta.url), "utf8");
const deps = (pkg: string) => Object.keys(JSON.parse(read(`../../${pkg}/package.json`)).dependencies).sort();

it("package dependencies, version and transport boundaries hold", () => {
  expect(deps("core")).toEqual(["fast-xml-parser"]);
  // The bundles keep fast-xml-parser and the Anthropic SDK external, so they must be declared.
  expect(deps("mcp")).toEqual(["@modelcontextprotocol/sdk", "@sso-integration-agent/core", "fast-xml-parser"]);
  expect(deps("cli")).toEqual(expect.arrayContaining(["@anthropic-ai/sdk", "fast-xml-parser"]));
  const pkg = JSON.parse(read("../package.json"));
  expect(pkg.dependencies["@sso-integration-agent/core"]).toBe("0.1.0");
  expect(VERSION).toBe(pkg.version);
  const src = read("../src/server.ts");
  expect(src).not.toContain("stdio");
  expect(src).not.toContain("streamableHttp");
});
