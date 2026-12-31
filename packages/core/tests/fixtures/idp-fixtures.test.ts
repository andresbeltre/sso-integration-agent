import { describe, it, expect } from "vitest";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parseSamlXml } from "../../src/parsers/saml.js";
import { parseIdpMetadata, parseSpMetadata } from "../../src/parsers/metadata.js";
import { decodeJwt } from "../../src/parsers/jwt.js";
import { executeTool } from "../../src/tools/registry.js";
import { detectIdp, IDP_INFO } from "../../src/catalog/index.js";
import type { VendorIdp } from "../../src/catalog/types.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../../../..");
const read = (idp: string, f: string) => readFileSync(join(ROOT, "fixtures", idp, f), "utf8");

const CASES: [VendorIdp, RegExp][] = [
  ["entra", /^https:\/\/login\.microsoftonline\.com\/[0-9a-f-]{36}\/v2\.0$/],
  ["okta", /^https:\/\/example\.okta\.com(\/oauth2\/default)?$/],
  ["google", /^https:\/\/accounts\.google\.com$/],
  ["adfs", /^https:\/\/adfs\.example\.com\/adfs$/],
  ["ping", /^https:\/\/auth\.pingone\.com\/[0-9a-f-]{36}\/as$/],
];

const EMAIL_RE = /[A-Z0-9._%+-]+@([A-Z0-9.-]+\.[A-Z]{2,})/gi;
const OK_DOMAIN = /(^|\.)example\.(com|org|net)$/i;

async function compare(idp: string, responseFile: string) {
  const resp = parseSamlXml(read(idp, responseFile));
  const idpMd = parseIdpMetadata(read(idp, "idp-metadata.xml"));
  const spMd = parseSpMetadata(read(idp, "sp-metadata.xml"));
  const a = resp.assertions[0]!;
  const result = await executeTool("compare_metadata", {
    idpEntityId: idpMd.entityId,
    spEntityId: spMd.entityId,
    assertionIssuer: resp.issuer,
    assertionAudience: a.conditions.audiences,
    assertionDestination: resp.destination,
    idpNameIdFormats: idpMd.nameIdFormats,
    spNameIdFormats: spMd.nameIdFormats,
    assertionNameIdFormat: a.subject.nameIdFormat,
    spAcsUrl: spMd.acsServices[0]?.location,
    spWantsSignedAssertions: spMd.wantAssertionsSigned,
    assertionIsSigned: a.isSigned,
  });
  expect(result.success).toBe(true);
  return (result as { data: { checks: { check: string; passed: boolean }[] } }).data.checks;
}

describe("IdP fixtures (every IdP in CASES)", () => {
  it("fixtures exist, agree with each other and fail only where intended", async () => {
    // SAML responses, metadata and id tokens parse and agree
    // SAML responses parse cleanly and pass every compare_metadata check
    for (const [idp] of CASES) {
      const r = parseSamlXml(read(idp, "saml-response.xml"));
      expect(r.parseErrors, idp).toEqual([]);
      expect(r.statusCode?.endsWith(":Success"), idp).toBe(true);
      const checks = await compare(idp, "saml-response.xml");
      for (const needle of ["issuer", "audience", "destination"]) {
        expect(checks.some((c) => c.check.toLowerCase().includes(needle)), `${idp}: ${needle}`).toBe(true);
      }
      expect(checks.filter((c) => !c.passed), idp).toEqual([]);
    }
    // IdP metadata has a certificate and an SSO URL that detectIdp recognises
    for (const [idp] of CASES) {
      const md = parseIdpMetadata(read(idp, "idp-metadata.xml"));
      expect(md.parseErrors, idp).toEqual([]);
      expect(md.certificates.length, idp).toBeGreaterThanOrEqual(1);
      expect(md.ssoServices[0]?.location, idp).toBeTruthy();
      expect(detectIdp({ url: md.ssoServices[0]!.location })?.idp).toBe(idp);
    }
    // id tokens decode with the expected issuer
    for (const [idp, issRe] of CASES) {
      const t = decodeJwt(read(idp, "id-token.jwt"));
      expect(t.decodeError, idp).toBeNull();
      expect(t.payload.iss, idp).toMatch(issRe);
    }
    // fixture files exist and hold no real email domains
    // every IDP_INFO fixture path exists
    for (const [idp] of CASES) {
      expect(IDP_INFO[idp].fixtures.length, idp).toBeGreaterThan(0);
      for (const f of IDP_INFO[idp].fixtures) expect(existsSync(join(ROOT, f)), f).toBe(true);
    }
    // contain only example.com/org/net email domains
    for (const [idp] of CASES) {
      const dir = join(ROOT, "fixtures", idp);
      for (const f of readdirSync(dir)) {
        const raw = readFileSync(join(dir, f), "utf8");
        const text = f.endsWith(".jwt") ? Buffer.from(raw.trim().split(".")[1]!, "base64url").toString("utf8") : raw;
        for (const m of text.matchAll(EMAIL_RE)) expect(m[1], `${idp}/${f}: ${m[0]}`).toMatch(OK_DOMAIN);
      }
    }
    // audience-mismatch variants fail only the audience check
    for (const idp of ["entra", "okta"]) {
      const checks = await compare(idp, "saml-response-audience-mismatch.xml");
      const aud = checks.find((c) => c.check.toLowerCase().includes("audience"));
      expect(aud?.passed, idp).toBe(false);
      expect(checks.filter((c) => c !== aud && !c.passed), idp).toEqual([]);
    }
  });
});
