import { describe, it, expect } from "vitest";
import { ADFS_ENTRIES } from "../../src/catalog/adfs.js";
import { matchMessage } from "../../src/catalog/index.js";

describe("ADFS catalog", () => {
  it("matches messages and labels code kinds", () => {
    // uses event-id kind for events and vendor-code for MSIS
    for (const e of ADFS_ENTRIES) {
      if (/^MSIS\d+$/.test(e.code)) expect(e.codeKind).toBe("vendor-code");
      if (/^Event \d+$/.test(e.code)) expect(e.codeKind).toBe("event-id");
    }
    // ranks the right entry first for real message text
    for (const [text, code] of [
      ["Error: Unknown Auth method was requested by the sign-in request", "adfs:msg:unknown-auth-method"],
      ["MSIS7042: The same client browser session has made '6' requests in the last '20' seconds. Contact your administrator for details.", "MSIS7042"],
      // MSIS5015's own text wins over the Event 364 wrapper text.
      ["Encountered error during federation passive request. Microsoft.IdentityServer.AuthenticationFailedException: MSIS5015: Authentication of the presented token failed. Token Binding claim in token must match the binding provided by the channel.", "MSIS5015"],
      ["A certificate couldn't be found in the certificate store. In certificate rollover scenarios, this can potentially cause a failure", "Event 249"],
      ["AD FS detected that one or more certificates in the AD FS configuration database needs to be updated manually.", "Event 385"],
    ] as const) {
      expect.soft(matchMessage(text, "adfs")[0]?.code, text).toBe(code);
    }
  });
});
