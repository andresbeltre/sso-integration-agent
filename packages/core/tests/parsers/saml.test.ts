import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { parseSamlXml, decodeBase64Saml } from "../../src/parsers/saml.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const fixture = (name: string) =>
  readFileSync(resolve(__dirname, "../../../../fixtures", name), "utf-8");

describe("parseSamlXml", () => {
  it("extracts fields and exposes expired or broken values", () => {
    // extracts every field of a valid response
    {
      const r = parseSamlXml(fixture("saml-response-valid.xml"));
      expect(r.parseErrors).toHaveLength(0);
      expect(r.type).toBe("response");
      expect(r.statusCode).toBe("urn:oasis:names:tc:SAML:2.0:status:Success");
      expect(r.destination).toBe("https://my-app.example.com/saml/acs");
      expect(r.assertions).toHaveLength(1);
      const { subject, conditions, attributes } = r.assertions[0]!;
      expect(subject.nameId).toContain("john.doe@contoso.com");
      expect(subject.nameIdFormat).toContain("emailAddress");
      expect(conditions.notBefore).toBe("2026-03-07T09:59:50Z");
      expect(conditions.notOnOrAfter).toBe("2030-03-07T10:05:00Z");
      expect(conditions.audiences).toContain("https://my-app.example.com");
      const valueOf = (part: string) => attributes[Object.keys(attributes).find((k) => k.includes(part))!];
      expect(valueOf("emailaddress")).toContain("john.doe@contoso.com");
      expect(valueOf("groups")).toHaveLength(2);
    }
    // exposes a past NotOnOrAfter for the validator to catch
    {
      const r = parseSamlXml(fixture("saml-response-expired.xml"));
      expect(r.parseErrors).toHaveLength(0);
      expect(new Date(r.assertions[0]!.conditions.notOnOrAfter!) < new Date()).toBe(true);
    }
    // exposes the wrong NameID format, wrong audience and missing signature of a broken response
    {
      const r = parseSamlXml(fixture("saml-response-broken.xml"));
      expect(r.parseErrors).toHaveLength(0);
      const a = r.assertions[0]!;
      expect(a.subject.nameIdFormat).toContain("transient");
      expect(a.conditions.audiences).toContain("https://staging.my-app.example.com");
      expect(a.conditions.audiences).not.toContain("https://my-app.example.com");
      expect(a.isSigned).toBe(false);
    }
  });
});

describe("decodeBase64Saml", () => {
  it("decodes base64, with or without whitespace", () => {
    // decodes base64 SAML back to XML
    {
      const xml = fixture("saml-response-valid.xml");
      const encoded = Buffer.from(xml).toString("base64");
      const decoded = decodeBase64Saml(encoded);
      expect(decoded).toContain("<samlp:Response");
    }
    // handles whitespace in base64 (as sent in HTTP POST forms)
    {
      const xml = "<samlp:Response/>";
      const encoded = Buffer.from(xml).toString("base64").replace(/(.{64})/g, "$1\n");
      expect(decodeBase64Saml(encoded)).toBe(xml);
    }
  });
});
