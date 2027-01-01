import { describe, it, expect } from "vitest";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderCoverageDoc } from "../../../scripts/gen-coverage-doc.mjs";
import { renderSetupDoc } from "../../../scripts/gen-setup-doc.mjs";
import { listCoverage } from "../src/catalog/coverage.js";
import { SETUP_GUIDES } from "../src/setup/index.js";

// Every relative link in the repo's Markdown (outside docs/superpowers, which holds
// historical plans) must point to an existing file, and #anchors into Markdown files
// must match a heading there (GitHub's slug rules).
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const SKIP_DIRS = new Set(["node_modules", "dist", ".git", ".claude"]);
const SKIP_PATHS = [path.join(ROOT, "docs", "superpowers")];

function markdownFiles(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (SKIP_DIRS.has(name) || SKIP_PATHS.includes(full)) continue;
    const st = statSync(full);
    if (st.isDirectory()) out.push(...markdownFiles(full));
    else if (name.endsWith(".md")) out.push(full);
  }
  return out;
}

function slug(heading: string): string {
  return heading
    .trim()
    .toLowerCase()
    .replace(/`/g, "")
    .replace(/[^\p{L}\p{N} _-]/gu, "")
    .replace(/ /g, "-");
}

function anchors(file: string): Set<string> {
  const text = readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, "");
  const seen = new Map<string, number>();
  const out = new Set<string>();
  for (const m of text.matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)) {
    const base = slug(m[1]!.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1"));
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    out.add(n === 0 ? base : `${base}-${n}`);
  }
  return out;
}

function links(file: string): string[] {
  const text = readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  return [...text.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)].map((m) => m[1]!);
}

describe("docs are generated and their links resolve", () => {
  it("docs are generated and their links resolve", () => {
    // docs
    {
      const files = markdownFiles(ROOT);
      // generated docs are up to date (pnpm docs:coverage, pnpm docs:setup)
      {
        const doc = (name: string) => readFileSync(path.join(ROOT, "docs", name), "utf8");
        expect(doc("idp-coverage.md")).toBe((renderCoverageDoc as (r: unknown) => string)(listCoverage()));
        expect(doc("setup-coverage.md")).toBe((renderSetupDoc as (g: unknown) => string)(SETUP_GUIDES));
      }
      // relative links and anchors resolve in every doc
      {
        // finds the docs
        for (const f of ["README.md", "docs/privacy.md", "docs/idp-coverage.md", "packages/cli/README.md"]) {
          expect(files).toContain(path.join(ROOT, f));
        }
        // relative links and anchors resolve in every doc
        {
          const broken: string[] = [];
          for (const file of files) {
            const rel = path.relative(ROOT, file);
            for (const target of links(file)) {
              if (/^[a-z][a-z0-9+.-]*:/i.test(target)) continue; // http:, https:, mailto:
              const [p, hash] = target.split("#") as [string, string | undefined];
              const resolved = p === "" ? file : path.resolve(path.dirname(file), decodeURIComponent(p));
              if (!resolved.startsWith(ROOT) || !existsSync(resolved)) {
                broken.push(`${rel}: ${target} (missing file)`);
                continue;
              }
              if (hash && resolved.endsWith(".md") && !anchors(resolved).has(hash)) broken.push(`${rel}: ${target} (missing anchor)`);
            }
          }
          expect(broken).toEqual([]);
        }
      }
    }
  });
});
