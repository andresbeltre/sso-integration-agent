import { describe, it, expect } from "vitest";
import { decodeJwt } from "../../src/parsers/jwt.js";

// Build a syntactically correct JWT with fake HS256 signature
function makeJwt(payload: Record<string, unknown>, header = { alg: "RS256", typ: "JWT", kid: "key-2026" }): string {
  const h = Buffer.from(JSON.stringify(header)).toString("base64url");
  const p = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${h}.${p}.fakesignature`;
}

const FUTURE_EXP = Math.floor(Date.now() / 1000) + 3600;  // 1 hour from now
const PAST_EXP   = Math.floor(Date.now() / 1000) - 3600;  // 1 hour ago
const NOW_IAT    = Math.floor(Date.now() / 1000) - 60;

describe("decodeJwt", () => {
  it("decodes claims and expiry, and reports malformed tokens", () => {
    // decodes claims and expiry
    // decodes the header, claims and expiry of a valid token
    {
      const r = decodeJwt(makeJwt({
        iss: "https://login.microsoftonline.com/tenant-abc/v2.0",
        sub: "user-sub-abc123",
        aud: "api://staffbase-app",
        exp: FUTURE_EXP,
        iat: NOW_IAT,
        email: "john.doe@contoso.com",
      }));
      expect(r.decodeError).toBeNull();
      expect(r.header).toMatchObject({ alg: "RS256", typ: "JWT", kid: "key-2026" });
      expect(r.payload).toMatchObject({
        iss: "https://login.microsoftonline.com/tenant-abc/v2.0",
        sub: "user-sub-abc123",
        aud: "api://staffbase-app",
        email: "john.doe@contoso.com",
      });
      expect(r.isExpired).toBe(false);
      expect(r.expiresAt).toBeInstanceOf(Date);
      expect(r.expiresAt!.getTime()).toBe(FUTURE_EXP * 1000);
    }
    // detects expiry and still decodes the claims
    {
      const r = decodeJwt(makeJwt({ iss: "https://i.example.com", exp: PAST_EXP }));
      expect(r.isExpired).toBe(true);
      expect(r.payload.iss).toBe("https://i.example.com");
    }
    // maps preferred_username to email when email claim is absent
    {
      const token = makeJwt({ preferred_username: "jane@example.com", exp: FUTURE_EXP });
      expect(decodeJwt(token).payload.email).toBe("jane@example.com");
    }
    // handles array audience claim
    {
      const token = makeJwt({ aud: ["api://app1", "api://app2"], exp: FUTURE_EXP });
      expect(Array.isArray(decodeJwt(token).payload.aud)).toBe(true);
    }
    // returns an error for non-JWT input and malformed base64url
    expect(decodeJwt("not.a.jwt.with.too.many.dots").decodeError).toBeTruthy();
    expect(decodeJwt("!!!.!!!.!!!").decodeError).toBeTruthy();
  });
});
