import { describe, it, expect } from "vitest";
import { matchMessage } from "../../src/catalog/index.js";

describe("google catalog", () => {
  it("matches message-only entries", () => {
    expect(
      matchMessage("SP-initiated Flow Invalid request, ACS URL in request https://sp.example.com/acs doesn't match configured ACS URL https://sp.example.com/other.", "google")[0].code,
    ).toBe("google:msg:acs-url-mismatch");
    expect(matchMessage("Invalid idpid provided in the url", "google")[0].code).toBe("google:msg:invalid-idpid");
  });
});
