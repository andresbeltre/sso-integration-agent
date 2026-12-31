import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { listCoverage } from "../src/catalog/coverage.js";
import { renderCoverageDoc } from "../../../scripts/gen-coverage-doc.mjs";

const DOC = fileURLToPath(new URL("../../../docs/idp-coverage.md", import.meta.url));

describe("docs/idp-coverage.md", () => {
  it("matches the generator output (run `npm run docs:coverage` after catalog changes)", () => {
    const expected = (renderCoverageDoc as (r: unknown) => string)(listCoverage());
    expect(readFileSync(DOC, "utf8"), "docs/idp-coverage.md is stale: run `npm run docs:coverage`").toBe(expected);
  });
});
