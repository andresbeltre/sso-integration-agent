import { describe, it, expect } from "vitest";
import { triageError, executeTool } from "../../src/index.js";

describe("triage and code lookup find codes, flag doubt and ask for fitting evidence", () => {
  it("triage and code lookup find codes, flag doubt and ask for fitting evidence", async () => {
    // triageError
    {
      // finds codes in noisy input, flags conflicts and doubt, and asks for evidence that fits
      {
        // finds the code in noisy input; unknown codes get no invented fix
        {
          // finds the code in noisy input and returns its entry
          // exact code
          {
            const r = triageError({ error_code: "AADSTS50105" });
            expect(r.match).toBe("exact");
            expect(r.confidence).toBe("high");
            expect(r.idp).toBe("entra");
            expect(r.fixSide).toBe("idp");
            expect(r.solvableNow).toBe(true);
            expect(r.nextEvidence).toEqual([]);
            expect(r.fixSteps.length).toBeGreaterThan(0);
            expect(new URL(r.sourceUrl!).host).toBe("learn.microsoft.com");
          }
          // extracts code from message text
          {
            const r = triageError({ message_text: "Sorry... AADSTS50105: Your administrator has configured the application to block users." });
            expect(r.match).toBe("exact");
            expect(r.code).toBe("AADSTS50105");
          }
          // Google URL + 'Error 400: redirect_uri_mismatch'
          {
            const r = triageError({ url: "https://accounts.google.com/signin/oauth/error", error_code: "Error 400: redirect_uri_mismatch" });
            expect(r.match).toBe("exact");
            expect(r.code).toBe("redirect_uri_mismatch");
            expect(r.confidence).toBe("high");
            expect(r.idp).toBe("google");
            expect(r.notes.some((n) => n.includes("not in the catalog"))).toBe(false);
          }
          // 'Event ID: 364' as error_code
          {
            const r = triageError({ error_code: "Event ID: 364" });
            expect(r.match).toBe("exact");
            expect(r.code).toBe("Event 364");
            expect(r.idp).toBe("adfs");
            expect(r.notes.some((n) => n.includes("not in the catalog"))).toBe(false);
          }
          // lowercase URN in message text matches (M2)
          {
            const r = triageError({ message_text: "status: urn:oasis:names:tc:saml:2.0:status:authnfailed" });
            expect(r.match).toBe("exact");
            expect(r.code).toBe("urn:oasis:names:tc:SAML:2.0:status:AuthnFailed");
          }
          // unknown codes point to the vendor's reference and offer no fix
          // unknown code
          {
            const r = triageError({ error_code: "AADSTS99999999" });
            expect(r.match).toBe("none");
            expect(r.idp).toBe("entra");
            expect(r.idpSource).toBe("code");
            expect(r.causes).toEqual([]);
            expect(r.fixSteps).toEqual([]);
            expect(r.fixSide).toBe("unknown");
            expect(r.solvableNow).toBe(false);
            expect(r.notes.some((n) => n.includes("https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes"))).toBe(true);
            expect(r.nextEvidence[0]?.kind).toBe("entra-sign-in-logs");
          }
          // unknown AADSTS code followed by invalid_scope stops at the AADSTS code
          {
            const r = triageError({ message_text: "AADSTS70011: The provided request must include a 'scope' input parameter. error=invalid_scope" });
            expect(r.match).toBe("none");
            expect(r.idp).toBe("entra");
            expect(r.solvableNow).toBe(false);
            expect(r.notes.some((n) => n.includes("AADSTS70011") && n.includes("https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes"))).toBe(true);
          }
          // Event number not in catalog is not extracted
          expect(triageError({ error_code: "Event ID: 9999" }).match).toBe("none");
          // returns copies, not catalog objects (M5)
          {
            const a = triageError({ error_code: "AADSTS50105" });
            a.causes.push("mutated");
            a.fixSteps[0]!.action = "mutated";
            const b = triageError({ error_code: "AADSTS50105" });
            expect(b.causes).not.toContain("mutated");
            expect(b.fixSteps[0]!.action).not.toBe("mutated");
            expect(b.entry?.fixSteps[0]?.action).not.toBe("mutated");
          }

        }
        // flags conflicts, notes doubt and never claims a guessed IdP
        {
          // flags codes that conflict with the IdP
          // idp conflict
          {
            const r = triageError({ error_code: "AADSTS50105", idp: "okta" });
            expect(r.match).toBe("exact");
            expect(r.confidence).toBe("medium");
            expect(r.solvableNow).toBe(false);
            expect(r.notes.some((n) => n.includes("okta") && n.includes("entra"))).toBe(true);
          }
          // vendor code on another IdP's host: medium + federation note
          {
            const r = triageError({ url: "https://example.okta.com/app/x/sso/saml", error_code: "AADSTS50105" });
            expect(r.match).toBe("exact");
            expect(r.idp).toBe("entra");
            expect(r.confidence).toBe("medium");
            expect(r.solvableNow).toBe(false);
            expect(r.notes.some((n) => n.includes("page host suggests okta") && n.includes("federation chain"))).toBe(true);
          }
          // code-sourced hint conflicting with another IdP's vendor code gets a note (SAML_200 + AADSTS50105)
          {
            const r = triageError({ error_code: "SAML_200", message_text: "AADSTS50105 something" });
            expect(r.confidence).toBe("medium");
            expect(r.notes.some((n) => n.includes("Code AADSTS50105 on this page is from Microsoft Entra ID") && n.includes("code SAML_200 is from Ping Identity"))).toBe(true);
          }
          // known IdP filtering out other IdPs' generic entries does not claim 'not in the catalog'
          {
            const cases = [
              [{ url: "https://login.microsoftonline.com/common/oauth2/v2.0/token", error_code: "invalid_client" }, "Microsoft Entra ID", ["okta", "google"]],
              [{ url: "https://example.okta.com/oauth2/v1/authorize", error_code: "redirect_uri_mismatch" }, "Okta", ["google"]],
              [{ url: "https://example.okta.com/oauth2/v1/authorize", error_code: "unauthorized_client" }, "Okta", ["ping"]],
            ] as const;
            for (const [facts, name, others] of cases) {
              const r = triageError(facts);
              expect(r.match).toBe("none");
              expect(r.alternatives).toEqual([]);
              expect(r.fixSteps).toEqual([]);
              expect(r.solvableNow).toBe(false);
              expect(r.notes.some((n) => n.includes("not in the catalog"))).toBe(false);
              const note = r.notes.find((n) => n.includes(`the catalog has no ${name} entry for it`));
              expect(note).toBeDefined();
              for (const o of others) expect(note).toContain(o);
              expect(note).toContain("not shown because they apply to other IdPs");
            }
          }
          // never claims an IdP it only guessed
          // standard OAuth code with no IdP: low, IdP unknown, alternatives listed
          for (const code of ["invalid_client", "invalid_grant"]) {
            const r = triageError({ error_code: code });
            expect(r.match).toBe("exact");
            expect(r.confidence).toBe("low");
            expect(r.solvableNow).toBe(false);
            expect(r.idp).toBe("unknown");
            expect(r.idpSource).toBe("none");
            expect(r.alternatives.length).toBeGreaterThan(0);
            expect(r.notes.some((n) => n.includes(`${code} is a standard OAuth error used by many IdPs`) && n.includes(`${r.entry?.idp}-specific`))).toBe(true);
            expect(r.nextEvidence.some((e) => LOG_KINDS.includes(e.kind))).toBe(false);
          }
          // shows the guess but keeps the IdP unknown
          for (const [msg, guess] of [
            ["Authentication failed. Please contact your administrator.", "okta"],
            ["error=access_denied&error_description=User is not assigned to the client application.", "okta"],
            ["Redirect URI mismatch", "ping"],
          ] as const) {
            const r = triageError({ message_text: msg });
            expect(r.match, msg).toBe("message");
            expect(r.entry?.idp, msg).toBe(guess);
            expect(r.idp, msg).toBe("unknown");
            expect(r.idpSource, msg).toBe("none");
            expect(r.confidence, msg).toBe("low");
            expect(r.solvableNow, msg).toBe(false);
            expect(r.notes.some((n) => n.startsWith(`IdP guessed from message text only (${guess})`)), msg).toBe(true);
            expect(r.nextEvidence.some((e) => LOG_KINDS.includes(e.kind)), msg).toBe(false);
            expect(r.nextEvidence.map((e) => e.kind), msg).toContain("saml-tracer");
          }
          // lowers confidence and adds notes when unsure
          // message match with an IdP hint: one hit medium, several low (M8)
          expect(triageError({ idp: "entra", message_text: "Invalid username or password." }).confidence).toBe("medium");
          expect(triageError({ idp: "entra", message_text: "Invalid username or password. The user account is disabled." }).confidence).toBe("low");
          // vendor-docs and unconfirmed-path notes (M8)
          {
            expect(triageError({ error_code: "AADSTS50105" }).notes.some((n) => n.includes("vendor documentation and not yet verified"))).toBe(true);
            const r = triageError({ error_code: "AADSTS50011" });
            expect(r.fixSteps.some((s) => !s.pathConfirmed)).toBe(true);
            expect(r.notes.some((n) => n.includes("menu path that is not confirmed"))).toBe(true);
          }

        }
        // asks for evidence that fits the IdP and browser
        {
          // url only
          {
            const r = triageError({ url: "https://example.okta.com/app/x/sso/saml" });
            expect(r.match).toBe("none");
            expect(r.idp).toBe("okta");
            expect(r.idpSource).toBe("url");
            expect(r.nextEvidence.map((e) => e.kind)).toEqual(["okta-system-log", "saml-tracer", "har-chrome"]);
          }
          // identifiers
          {
            const r = triageError({ error_code: "AADSTS50105", correlation_id: "abc", timestamp: "2026-11-15T10:00:00Z" });
            expect(r.identifiers.correlationId).toBe("abc");
            expect(r.identifiers.howToUse).toMatch(/sign-in logs/i);
          }
          // SAML URN + Entra URL uses Entra-aware evidence (M1)
          {
            const r = triageError({ url: "https://login.microsoftonline.com/x/saml2", message_text: "urn:oasis:names:tc:SAML:2.0:status:AuthnFailed" });
            expect(r.match).toBe("exact");
            expect(r.nextEvidence[0]?.kind).toBe("entra-sign-in-logs");
          }
          // har-* in entry evidence is replaced by the browser's HAR kind (M8)
          {
            const r = triageError({ url: "https://example.okta.com/oauth2/v1/token", error_code: "invalid_grant", browser: "firefox" });
            expect(r.entry?.idp).toBe("okta");
            const kinds = r.nextEvidence.map((e) => e.kind);
            expect(kinds).toContain("har-firefox");
            expect(kinds).not.toContain("har-chrome");
          }

        }
      }
    }
    // lookup_error_code with idp and only other IdPs' generic entries
    {
      // lookup_error_code and triage_error tools
      {
        // returns found:false naming the IdPs that have entries
        {
          const r = await executeTool("lookup_error_code", { code: "invalid_client", idp: "entra" });
          expect(r.success).toBe(true);
          const d = (r as { data: { found: boolean; message: string } }).data;
          expect(d.found).toBe(false);
          expect(d.message).toContain("okta");
          expect(d.message).toContain("google");
        }
        // vendor codes of another IdP are still returned
        {
          const r = await executeTool("lookup_error_code", { code: "AADSTS50105", idp: "okta" });
          expect(r.success && (r.data as { found: boolean; idp: string }).idp).toBe("entra");
        }
        // empty input fails
        expect(await executeTool("triage_error", {})).toEqual({
          success: false, error: "Provide at least one of error_code, message_text or url.",
        });
        // lookup_error_code accepts an idp
        {
          const r = await executeTool("lookup_error_code", { code: "invalid_client", idp: "google" });
          expect(r.success && (r.data as { idp: string }).idp).toBe("google");
          const r2 = await executeTool("lookup_error_code", { code: "invalid_client", idp: "okta" });
          expect(r2.success && (r2.data as { idp: string }).idp).toBe("okta");
        }
        // returns triage data
        {
          const r = await executeTool("triage_error", { error_code: "AADSTS50105" });
          expect(r.success && (r.data as { match: string }).match).toBe("exact");
        }
      }
    }
  });
});

const LOG_KINDS = ["entra-sign-in-logs", "okta-system-log", "adfs-event-log", "google-audit-log", "ping-logs"];


