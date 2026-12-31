import { describe, it, expect } from "vitest";
import { matchMessage } from "../../src/catalog/index.js";

describe("entra catalog", () => {
  it("ranks the right entry first for real message text", () => {
    // does not rank 70001 for generic not-found-in-directory text
    {
      const hits = matchMessage("Application with identifier 'abc' was not found in the directory", "entra");
      expect(hits[0]?.code).not.toBe("AADSTS70001");
    }
    // ranks the right entry first for real message text
    for (const [text, code] of [
      ["The application wasn't found in the directory/tenant", "AADSTS700016"],
      ["Access has been blocked by Conditional Access policies", "AADSTS53003"],
      ["The signed in user is not assigned to a role for the application", "AADSTS50105"],
      ["The reply URL does not match the reply URLs configured for the application", "AADSTS50011"],
    ] as const) {
      expect.soft(matchMessage(text, "entra")[0]?.code, text).toBe(code);
    }
  });
});
