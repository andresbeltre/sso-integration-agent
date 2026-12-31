import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(resolve(__dirname, "../package.json"), "utf-8"));

describe("core package boundaries", () => {
  it("has no AI or CLI dependencies", () => {
    for (const dep of ["@anthropic-ai/sdk", "chalk", "commander", "dotenv"]) {
      expect(pkg.dependencies ?? {}).not.toHaveProperty(dep);
    }
  });
});
