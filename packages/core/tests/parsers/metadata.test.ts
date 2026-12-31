import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { parseIdpMetadata, parseSpMetadata } from "../../src/parsers/metadata.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const fixture = (name: string) =>
  readFileSync(resolve(__dirname, "../../../../fixtures", name), "utf-8");

const EMAIL_FORMAT = "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress";

it("parses IdP and SP metadata", () => {
  // parseIdpMetadata extracts entity ID, endpoints, NameID formats and certificate
  {
    const r = parseIdpMetadata(fixture("idp-metadata.xml"));
    expect(r.parseErrors).toHaveLength(0);
    expect(r.entityId).toBe("https://dev-123456.okta.com/app/exk1abc/sso/saml/metadata");
    const bindings = r.ssoServices.map((s) => s.binding);
    expect(bindings).toContain("urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST");
    expect(bindings).toContain("urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect");
    expect(r.sloServices.length).toBeGreaterThanOrEqual(1);
    expect(r.nameIdFormats).toContain(EMAIL_FORMAT);
    // Whitespace-stripped base64.
    expect(r.signingCertificates[0]).toMatch(/^[A-Za-z0-9+/]/);
    expect(r.signingCertificates[0]!.length).toBeGreaterThan(20);
  }
  // parseSpMetadata extracts entity ID, ACS, signing flags, NameID formats and required attributes
  {
    const r = parseSpMetadata(fixture("sp-metadata.xml"));
    expect(r.parseErrors).toHaveLength(0);
    expect(r.entityId).toBe("https://my-app.example.com");
    expect(r.acsServices[0]!.location).toBe("https://my-app.example.com/saml/acs");
    expect(r.wantAssertionsSigned).toBe(true);
    expect(r.authnRequestsSigned).toBe(true);
    expect(r.nameIdFormats).toContain(EMAIL_FORMAT);
    const required = r.requiredAttributes.filter((a) => a.isRequired).map((a) => a.friendlyName);
    expect(required).toEqual(expect.arrayContaining(["email", "firstName", "lastName"]));
  }
});

describe("parseIdpMetadata — error handling", () => {
  it("returns errors for invalid or incomplete metadata", () => {
    // returns error for completely invalid XML
    {
      const result = parseIdpMetadata("this is not xml at all");
      expect(result.parseErrors.length).toBeGreaterThan(0);
    }
    // returns error when IDPSSODescriptor is missing
    {
      const result = parseIdpMetadata(
        `<md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="https://sp.example.com">
          <md:SPSSODescriptor/>
        </md:EntityDescriptor>`
      );
      expect(result.parseErrors.some((e) => e.includes("IDPSSODescriptor"))).toBe(true);
    }
  });
});
