import { expect, it } from "vitest";
import { ADFS_ENTRIES } from "../../src/catalog/adfs.js";
import { matchMessage } from "../../src/catalog/index.js";
import { OKTA_ENTRIES } from "../../src/catalog/okta.js";
import type { IdpId } from "../../src/catalog/types.js";

/** Real message text and the entry that must rank first. */
const SAMPLES: Partial<Record<IdpId, [string, string][]>> = {
  entra: [
    ["The application wasn't found in the directory/tenant", "AADSTS700016"],
    ["Access has been blocked by Conditional Access policies", "AADSTS53003"],
    ["The signed in user is not assigned to a role for the application", "AADSTS50105"],
    ["The reply URL does not match the reply URLs configured for the application", "AADSTS50011"],
  ],
  okta: [
    ["400 Bad Request: The 'redirect_uri' parameter must be a Login redirect URI in the client app settings.", "okta:msg:redirect-uri-not-login-redirect-uri"],
    ["error=access_denied&error_description=User is not assigned to the client application.", "okta:msg:user-not-assigned-to-client-application"],
    ["403 App Not Assigned. Sorry, you cannot access Example App because you are not assigned this app in Okta.", "okta:msg:app-not-assigned-403"],
    ["Policy evaluation failed for this request, please check the policy configurations.", "okta:msg:policy-evaluation-failed"],
    ["You are not allowed to access this app. To request access, contact an admin.", "okta:msg:not-allowed-to-access-this-app"],
    ["Browser requests to the token endpoint must use Proof Key for Code Exchange.", "okta:msg:browser-token-request-requires-pkce"],
    ["A client_id must be provided in the request.", "okta:msg:client-id-must-be-provided"],
    ["The client_assertion token is expired.", "okta:msg:client-assertion-expired"],
    ["400: Bad Request Error Code: GENERAL_NONSUCCESS", "okta:msg:general-nonsuccess-idp-issuer-mismatch"],
    ["Unable to sign in", "okta:msg:unable-to-sign-in"],
    ["400 Bad Request: The \"post_logout_redirect_uri\" parameter must be a Logout redirect URI in the client app settings.", "okta:msg:post-logout-redirect-uri-not-registered"],
    ["Password is expired and must be changed.", "E0000064"],
    ["Authentication failed", "E0000004"],
    ["You do not have permission to perform the requested action", "E0000006"],
    ["Invalid token provided", "E0000011"],
    ["User Locked", "E0000069"],
    ["The username and/or the password you entered is incorrect. Please try again.", "E0000207"],
    ["error=invalid_grant error_description=The authorization code is invalid or has expired.", "invalid_grant"],
    ["error=invalid_client error_description=Client authentication failed. Either the client or the client credentials are invalid", "invalid_client"],
  ],
  google: [
    ["SP-initiated Flow Invalid request, ACS URL in request https://sp.example.com/acs doesn't match configured ACS URL https://sp.example.com/other.", "google:msg:acs-url-mismatch"],
    ["Invalid idpid provided in the url", "google:msg:invalid-idpid"],
  ],
  adfs: [
    ["Error: Unknown Auth method was requested by the sign-in request", "adfs:msg:unknown-auth-method"],
    ["MSIS7042: The same client browser session has made '6' requests in the last '20' seconds. Contact your administrator for details.", "MSIS7042"],
    // MSIS5015's own text wins over the Event 364 wrapper text.
    ["Encountered error during federation passive request. Microsoft.IdentityServer.AuthenticationFailedException: MSIS5015: Authentication of the presented token failed. Token Binding claim in token must match the binding provided by the channel.", "MSIS5015"],
    ["A certificate couldn't be found in the certificate store. In certificate rollover scenarios, this can potentially cause a failure", "Event 249"],
    ["AD FS detected that one or more certificates in the AD FS configuration database needs to be updated manually.", "Event 385"],
  ],
  ping: [
    ["Unexpected System Error. Reference: 1a2b3c", "ping:msg:pf-incoming-binding-not-enabled"],
    ["Connection status: partner not active", "ping:msg:pf-partner-not-active"],
    ["Invalid redirect_uri", "ping:msg:pf-invalid-redirect-uri"],
    ["ERROR Unknown or invalid client_id", "ping:msg:pf-unknown-client-id"],
    ["Redirect URI mismatch", "ping:msg:p1-redirect-uri-mismatch"],
    ["The request could not be completed. One or more validation errors were in the request.", "ping:msg:p1-redirect-uri-mismatch"],
    ["Audit event: User Access Denied", "ping:msg:p1-user-denied-application-access"],
  ],
};

it("ranks the right entry first for real message text from every IdP", () => {
  for (const [idp, rows] of Object.entries(SAMPLES)) {
    for (const [text, code] of rows) expect.soft(matchMessage(text, idp as IdpId)[0]?.code, text).toBe(code);
  }
  expect(matchMessage("Application with identifier 'abc' was not found in the directory", "entra")[0]?.code).not.toBe("AADSTS70001");
  // Every message-only Okta entry has a sample above.
  const covered = new Set(SAMPLES.okta!.map(([, code]) => code));
  for (const e of OKTA_ENTRIES) if (e.codeKind === "message-only") expect.soft(covered.has(e.code), e.code).toBe(true);
  for (const e of ADFS_ENTRIES) {
    if (/^MSIS\d+$/.test(e.code)) expect.soft(e.codeKind, e.code).toBe("vendor-code");
    if (/^Event \d+$/.test(e.code)) expect.soft(e.codeKind, e.code).toBe("event-id");
  }
});
