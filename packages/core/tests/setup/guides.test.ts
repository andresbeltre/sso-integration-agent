import { describe, it, expect } from "vitest";
import { SETUP_GUIDES, OFFICIAL_SOURCE_HOSTS } from "../../src/index.js";
import type { AppField } from "../../src/index.js";

const FIELDS: AppField[] = ["appName", "spEntityId", "acsUrl", "signOnUrl", "nameIdFormat", "attributes", "redirectUris", "appType"];

function hostOk(url: string): boolean {
  const u = new URL(url);
  return u.protocol === "https:" && OFFICIAL_SOURCE_HOSTS.includes(u.hostname);
}

describe("setup guide invariants", () => {
  it("covers every IdP, protocol and phase, from official sources", () => {
    // covers every IdP, protocol and phase with valid placeholders
    // has one guide per idp and protocol
    {
      const ids = SETUP_GUIDES.map((g) => g.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const g of SETUP_GUIDES) expect(g.id).toBe(`${g.idp}-${g.protocol}`);
    }
    // uses only known placeholders, balanced optional segments, and every required field
    for (const g of SETUP_GUIDES) {
      for (const text of g.steps.flatMap((s) => [s.action, s.menuPath ?? ""])) {
        for (const m of text.matchAll(/\{\{(\w+)\}\}/g)) expect.soft(FIELDS, `${g.id}: ${text}`).toContain(m[1]);
        expect.soft(text.split("[[").length, `${g.id}: ${text}`).toBe(text.split("]]").length);
      }
      const all = g.steps.map((s) => `${s.action} ${s.menuPath ?? ""}`).join(" ");
      for (const f of g.requires) expect.soft(all, `${g.id}: ${f}`).toContain(`{{${f}}}`);
    }
    // covers create, configure, assign, handoff and test, and hands over at least two values
    for (const g of SETUP_GUIDES) {
      const phases = new Set<string>(g.steps.map((s) => s.phase));
      for (const p of ["create", "configure", "assign", "handoff", "test"]) expect.soft(phases.has(p), `${g.id}: ${p}`).toBe(true);
      expect.soft(g.handoff.length, g.id).toBeGreaterThanOrEqual(2);
    }
    // cites official sources and explains unconfirmed paths
    // cites official vendor pages only and labels its verification level
    for (const g of SETUP_GUIDES) {
      const urls = [g, ...g.steps, ...g.rules].flatMap((x) => (x.sourceUrl ? [x.sourceUrl] : []));
      expect.soft(g.sourceUrl, g.id).toBeTruthy();
      for (const u of [...urls, ...(g.extraSourceUrls ?? []), ...(g.claimSources ? [g.claimSources.sourceUrl] : [])]) expect.soft(hostOk(u), `${g.id}: ${u}`).toBe(true);
      expect.soft(g.verification, g.id).toMatch(/^(vendor-docs|live-tenant)$/);
    }
    // explains every unconfirmed menu path
    for (const g of SETUP_GUIDES) {
      for (const s of g.steps) {
        if (!s.pathConfirmed) expect.soft(s.note?.trim().length ?? 0, `${g.id}: ${s.action}`).toBeGreaterThan(0);
        if (!s.menuPath) expect.soft(s.pathConfirmed, `${g.id}: ${s.action}`).toBe(true);
      }
    }
  });
});
