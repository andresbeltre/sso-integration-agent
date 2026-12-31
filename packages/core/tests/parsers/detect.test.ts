import { describe, it, expect } from "vitest";
import { detectInputType } from "../../src/parsers/detect.js";

const SAML_RESPONSE_XML = `<samlp:Response xmlns:samlp="urn:oasis:names:tc:SAML:2.0:protocol">
  <saml:Issuer>https://idp.example.com</saml:Issuer>
</samlp:Response>`;

const IDP_METADATA_XML = `<md:EntityDescriptor>
  <md:IDPSSODescriptor protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol"/>
</md:EntityDescriptor>`;

const SP_METADATA_XML = `<md:EntityDescriptor>
  <md:SPSSODescriptor/>
</md:EntityDescriptor>`;

// Minimal valid HS256 JWT (header.payload.sig — fake but structurally correct)
const JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9" +
  ".eyJpc3MiOiJodHRwczovL2V4YW1wbGUuY29tIiwic3ViIjoiMTIzIn0" +
  ".SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

const B64_SAML = Buffer.from(SAML_RESPONSE_XML).toString("base64");

describe("detectInputType", () => {
  it("detects each input type, ignoring surrounding whitespace", () => {
    for (const [input, type] of [
      [JWT, "jwt_token"],
      [`\n  ${JWT}  \n`, "jwt_token"],
      [SAML_RESPONSE_XML, "saml_response_xml"],
      [IDP_METADATA_XML, "idp_metadata_xml"],
      [SP_METADATA_XML, "sp_metadata_xml"],
      [B64_SAML, "saml_assertion_b64"],
      ["AADSTS50105", "error_code"],
      ["saml_error_invalid_audience", "error_code"],
    ] as const) {
      expect.soft(detectInputType(input), input).toBe(type);
    }
  });
});
