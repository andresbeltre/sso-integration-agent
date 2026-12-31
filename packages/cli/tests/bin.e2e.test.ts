import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path, { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";
import { FIXTURES } from "./helpers.js";

const BIN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist/bin/index.js");

it("the built command runs, and .env limits which folders it may read", () => {
  const dir = mkdtempSync(join(tmpdir(), "sso-cli-bin-"));
  const env = { ...process.env };
  delete env["SSO_INTEGRATION_AGENT_ALLOWED_DIRS"];
  const run = (...args: string[]) => spawnSync(process.execPath, [BIN, ...args], { cwd: dir, env, encoding: "utf8" });
  const plan = ["plan", "--idp", "okta", "--protocol", "saml", "--name", "P", "--sp-metadata", join(FIXTURES, "okta/sp-metadata.xml")];
  const verify = ["verify", "--protocol", "saml", "--idp-metadata", join(FIXTURES, "okta/idp-metadata.xml")];
  try {
    expect(run("--help").stdout).toContain("audit");
    const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
    expect(run("--version").stdout.trim()).toBe(version);
    for (const args of [plan, verify]) expect(run(...args)).toMatchObject({ status: 0, stderr: "" });
    writeFileSync(join(dir, ".env"), "SSO_INTEGRATION_AGENT_ALLOWED_DIRS=/nonexistent-dir\n");
    for (const args of [plan, verify]) {
      const r = run(...args);
      expect(r.status).toBe(1);
      expect(r.stdout + r.stderr).toContain("outside SSO_INTEGRATION_AGENT_ALLOWED_DIRS");
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
