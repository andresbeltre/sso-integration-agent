import { describe, it, expect } from "vitest";
import { CATALOG, EVIDENCE, IDP_INFO, findEntries } from "../../src/catalog/index.js";
import { listKnownCodes } from "../../src/validators/error-codes.js";
import { OFFICIAL_SOURCE_HOSTS } from "../../src/catalog/types.js";

function hostOk(url: string): boolean {
  const u = new URL(url);
  return u.protocol === "https:" && OFFICIAL_SOURCE_HOSTS.includes(u.hostname);
}

// Loops use expect.soft with a label, so one run names every bad entry.
describe("catalog invariants", () => {
  it("every entry is officially sourced, well formed, findable and unique", () => {
    // every entry, IdP and evidence item is officially sourced and well formed
    // every entry is sourced, fixable and well formed
    expect(CATALOG.length).toBeGreaterThan(0);
    for (const e of CATALOG) {
      const id = `${e.idp} ${e.code}`;
      expect.soft(hostOk(e.sourceUrl), `${id}: ${e.sourceUrl}`).toBe(true);
      expect.soft(e.verification, id).toMatch(/^(vendor-docs|live-tenant)$/);
      expect.soft(e.causes.length, `${id}: causes`).toBeGreaterThanOrEqual(1);
      expect.soft(e.fixSteps.length, `${id}: fixSteps`).toBeGreaterThanOrEqual(1);
      for (const s of e.fixSteps) {
        if (s.pathConfirmed === false) expect.soft(s.note?.trim().length ?? 0, `${id}: note`).toBeGreaterThan(0);
        if (!s.menuPath) expect.soft(s.pathConfirmed, `${id}: pathConfirmed`).toBe(true);
        if (s.sourceUrl) expect.soft(hostOk(s.sourceUrl), `${id}: ${s.sourceUrl}`).toBe(true);
      }
      for (const p of e.messagePatterns) expect.soft(p, id).toBe(p.toLowerCase());
      if (e.codeKind === "message-only") expect.soft(e.code, id).toMatch(/^(entra|okta|google|adfs|ping):msg:[a-z0-9-]+$/);
      for (const k of e.evidenceIfUnsolved) expect.soft(EVIDENCE.some((x) => x.kind === k), `${id}: ${k}`).toBe(true);
    }
    // IdP and evidence sources are official, and evidence has steps
    for (const info of Object.values(IDP_INFO)) expect.soft(hostOk(info.errorReferenceUrl), info.idp).toBe(true);
    for (const ev of EVIDENCE) {
      for (const u of [ev.sourceUrl, ...(ev.extraSourceUrls ?? [])]) expect.soft(hostOk(u), `${ev.kind}: ${u}`).toBe(true);
      expect.soft(ev.verification, ev.kind).toMatch(/^(vendor-docs|live-tenant)$/);
      expect.soft(ev.steps.length, ev.kind).toBeGreaterThanOrEqual(2);
    }
    // codes are findable and unique
    // every code and alias finds its own entry first
    for (const e of CATALOG) {
      for (const c of [e.code, ...(e.aliases ?? [])]) {
        expect.soft(findEntries(c, e.idp)[0]?.code, `${e.idp} ${c}`).toBe(e.code);
      }
    }
    // has no duplicate idp+code (including aliases)
    {
      const seen = new Set<string>();
      for (const e of CATALOG) {
        for (const c of [e.code, ...(e.aliases ?? [])]) {
          const key = `${e.idp}|${c.toLowerCase()}`;
          expect(seen.has(key), key).toBe(false);
          seen.add(key);
        }
      }
    }
    // codes shared by more than one IdP are exactly the allow-list
    {
      const owners = new Map<string, Set<string>>();
      for (const e of CATALOG) {
        for (const c of [e.code, ...(e.aliases ?? [])]) {
          const k = c.toLowerCase();
          if (!owners.has(k)) owners.set(k, new Set());
          owners.get(k)!.add(e.idp);
        }
      }
      const shared = [...owners].filter(([, s]) => s.size > 1).map(([k]) => k).sort();
      expect(shared).toEqual(["invalid_client", "invalid_grant"]);
    }
    // listKnownCodes has no duplicates
    {
      const codes = listKnownCodes();
      expect(codes.length).toBe(new Set(codes).size);
    }
  });
});
