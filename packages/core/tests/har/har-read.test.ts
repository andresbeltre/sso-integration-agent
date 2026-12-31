import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { mkdtempSync, writeFileSync, rmSync, truncateSync, openSync, closeSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createSession } from "../../src/session.js";
import { MAX_HAR_BYTES } from "../../src/artifacts/files.js";

let dir: string;
const mk = () => createSession({ allowedRoots: null, env: {} });

beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), "sso-har-read-"));
  const pad = "x".repeat(12 * 1024 * 1024);
  writeFileSync(join(dir, "big.har"), JSON.stringify({ log: { entries: [], comment: pad } }));
  closeSync(openSync(join(dir, "huge.har"), "w"));
  truncateSync(join(dir, "huge.har"), MAX_HAR_BYTES + 1);
});
afterAll(() => rmSync(dir, { recursive: true, force: true }));

describe("readHarFile", () => {
  it("reads large HARs without storing them, within the path rules", async () => {
    // reads a 12 MB HAR that load_artifact refuses, without storing it
    {
      const s = mk();
      const text = await s.readHarFile(join(dir, "big.har"));
      expect(text.length).toBeGreaterThan(12 * 1024 * 1024);
      expect(s.store.size).toBe(0);
      await expect(s.loadFile(join(dir, "big.har"))).rejects.toThrow(/limit is 10 MB/);
    }
    // refuses HARs that are too big, relative or outside the allowed dirs
    // refuses HARs over 100 MB and relative paths
    {
      const s = mk();
      await expect(s.readHarFile(join(dir, "huge.har"))).rejects.toThrow(/limit is 100 MB/);
      await expect(s.readHarFile("relative.har")).rejects.toThrow(/only absolute paths/);
    }
    // applies SSO_INTEGRATION_AGENT_ALLOWED_DIRS
    {
      const s = createSession({ allowedRoots: null, env: { SSO_INTEGRATION_AGENT_ALLOWED_DIRS: "/nonexistent-dir" } });
      await expect(s.readHarFile(join(dir, "big.har"))).rejects.toThrow(/outside SSO_INTEGRATION_AGENT_ALLOWED_DIRS/);
    }
  });
});
