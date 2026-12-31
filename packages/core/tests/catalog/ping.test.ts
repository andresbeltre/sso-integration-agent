import { describe, it, expect } from "vitest";
import { matchMessage } from "../../src/catalog/index.js";

describe("Ping catalog", () => {

  const samples: [string, string][] = [
    ["Unexpected System Error. Reference: 1a2b3c", "ping:msg:pf-incoming-binding-not-enabled"],
    ["Connection status: partner not active", "ping:msg:pf-partner-not-active"],
    ["Invalid redirect_uri", "ping:msg:pf-invalid-redirect-uri"],
    ["ERROR Unknown or invalid client_id", "ping:msg:pf-unknown-client-id"],
    ["Redirect URI mismatch", "ping:msg:p1-redirect-uri-mismatch"],
    ["The request could not be completed. One or more validation errors were in the request.", "ping:msg:p1-redirect-uri-mismatch"],
    ["Audit event: User Access Denied", "ping:msg:p1-user-denied-application-access"],
  ];
  it("ranks the right entry first for real message text", () => {
    for (const [text, code] of samples) expect.soft(matchMessage(text, "ping")[0]?.code, text).toBe(code);
  });
});
