import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { VERSION } from "../src/version.js";

const read = (rel: string) => readFileSync(new URL(rel, import.meta.url), "utf8");
const pkg = JSON.parse(read("../package.json")) as Record<string, any>;

describe("package metadata", () => {
  it("dependencies, version and transport boundaries hold", () => {
    // depends only on the sdk and core
    {
      expect(Object.keys(pkg.dependencies).sort()).toEqual([
        "@modelcontextprotocol/sdk",
        "@sso-integration-agent/core",
      ]);
      expect(pkg.dependencies["@sso-integration-agent/core"]).toBe("0.1.0");
      const all = JSON.stringify({
        d: pkg.dependencies,
        dev: pkg.devDependencies,
        peer: pkg.peerDependencies,
        opt: pkg.optionalDependencies,
      });
      expect(all).not.toContain("@sso-integration-agent/cli");
      expect(all).not.toContain("@anthropic-ai/sdk");
    }
    // VERSION matches package version
    expect(VERSION).toBe(pkg.version);
    // keeps transports out of server.ts
    {
      const src = read("../src/server.ts");
      expect(src).not.toContain("stdio");
      expect(src).not.toContain("streamableHttp");
    }
  });
});
