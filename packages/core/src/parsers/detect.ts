import type { InputType } from "../types.js";

/** Order matters: more specific checks run first. */
export function detectInputType(raw: string): InputType {
  const trimmed = raw.trim();

  if (/^[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]*$/.test(trimmed)) {
    try {
      const headerJson = Buffer.from(trimmed.split(".")[0]!, "base64url").toString("utf-8");
      const header = JSON.parse(headerJson) as Record<string, unknown>;
      if (header["alg"] || header["typ"] === "JWT") return "jwt_token";
    } catch {
      // not a JWT header — fall through
    }
  }

  if (trimmed.startsWith("<")) {
    if (/IDPSSODescriptor/i.test(trimmed)) return "idp_metadata_xml";
    if (/SPSSODescriptor/i.test(trimmed)) return "sp_metadata_xml";
    return "saml_response_xml";
  }

  if (/^[A-Za-z0-9+/\s]+=*$/.test(trimmed) && trimmed.replace(/\s/g, "").length > 100) {
    try {
      const decoded = Buffer.from(trimmed.replace(/\s/g, ""), "base64").toString("utf-8");
      if (decoded.trim().startsWith("<")) return "saml_assertion_b64";
    } catch {
      // not valid base64 — fall through
    }
  }

  if (trimmed.length < 150 && !/\n/.test(trimmed)) return "error_code";

  return "unknown";
}
