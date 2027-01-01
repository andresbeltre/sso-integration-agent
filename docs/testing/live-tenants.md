# Live-tenant test protocol

This is how the setup guides and `verify_integration` are proven against real identity providers before a release. Each run makes a real integration in a test tenant, signs a real test user in through it, and records the result. A guide's `verification` label moves from `vendor-docs` to `live-tenant` only after a run that passes all of the following:

- every step matched the console;
- the test app accepted the sign-in;
- verify said `working`;
- the negative test failed for the right reason.

The harness is in [`e2e/live`](../../e2e/live/README.md). Run `pnpm selftest` there first: it must print `SELFTEST PASSED`.

## Targets

| Target | Guide | What's proven |
|---|---|---|
| `entra-saml` | `entra-saml` | Enterprise app, SAML, signed assertion accepted by node-saml |
| `entra-oidc` | `entra-oidc` | App registration (web, with a client secret), ID token accepted by openid-client |
| `okta-saml` | `okta-saml` | App integration wizard, SAML 2.0 |
| `okta-oidc` | `okta-oidc` | App integration wizard, OIDC web app, org authorization server |
| `google-saml` | `google-saml` | Custom SAML app in the Admin console |

## Accounts

Test tenants only, never a production tenant. Each needs two identities:

- an **admin**, used only in the admin console;
- a **test user** with no MFA. The test user is the only identity whose password goes into the test environment.

A test user with MFA still works for a run you watch: `LIVE_HEADED=1` opens the browser so you can answer the prompt (see [`e2e/live`](../../e2e/live/README.md#mfa-live_headed1)). An unattended run needs a user without MFA.

| IdP | Tenant | Admin | Test user |
|---|---|---|---|
| Microsoft Entra ID | A tenant you own, for example the one a free Azure account creates. If the non-gallery SAML option isn't offered, start an Entra ID P1 or P2 trial. | Cloud Application Administrator or Application Administrator | A member user with a password and **no MFA**: turn security defaults off in this test tenant, or exclude the user from any Conditional Access policy that requires MFA. Sign in once by hand first, to set the password. |
| Okta | An Integrator Free Plan org (developer.okta.com). Sign-up asks for a business email address; a forwarding address on a domain you own works. | Super administrator | An **active** user with a password (activate it and set the password before the run; the activation email goes to the user's address). Give the test app its own authentication policy with a first rule that allows **password only**: the default policies can require Okta Verify or a passkey, which a browser driver can't satisfy. The Okta dashboard's own policy may still ask the user to enroll a passkey the first time they sign in there; that doesn't affect the test app. |
| Google Workspace | A Workspace trial or Cloud Identity on a domain you control | Super administrator | A user in an organizational unit where the test app is turned **ON**. Sign in once by hand first, to accept terms and set the password. 2-Step Verification must be off for this user. |

## Who does what

Admin consoles usually require MFA for admins. Entra in particular enforces it for the admin center. So the work is split:

1. **Console steps.** Someone with the admin login follows the runbook (`LIVE_TARGET=<target> pnpm plan`) in the console and records each step. That is either the owner, or an agent working in the owner's own signed-in browser while the owner answers the MFA prompts. An agent in a cloud session never holds an admin password.
2. **Sign-in and verify.** This is automated. An agent runs `pnpm signin` with the test user's credentials and records the result.

For Entra ID, an agent can also do the setup itself through Microsoft's MCP server, with you approving each change: see [entra-mcp.md](entra-mcp.md).

## Network (cloud sessions)

The browser driver and the test app need these hosts. The admin consoles are not on the list because they're used in the owner's browser.

- Entra: `login.microsoftonline.com`, `aadcdn.msauth.net`, `aadcdn.msftauth.net`, `logincdn.msauth.net`
- Okta: `<org>.okta.com`, `ok12static.oktacdn.com`, plus any other `*.oktacdn.com` host the sign-in page loads (the proxy log names it)
- Google: `accounts.google.com`, `ssl.gstatic.com`, `www.gstatic.com`

A blocked asset host shows up as an `[agent-proxy]` line after the run, and usually as a blank or unstyled page in the screenshots. Add that exact host and run again.

## Credentials

- `LIVE_USERNAME`, `LIVE_PASSWORD` and `LIVE_CLIENT_SECRET` are environment variables, set by the owner in the environment's settings or in their own shell.
- Never put them in chat, in a file in the repo, in a PR or in an issue.
- A password is typed into a web form, so it can't be a header-only network secret.
- Every command in a session that uses the environment can read these variables. That is acceptable only because they belong to a throwaway test user in a test tenant.
- After testing, delete the test users and client secrets, or rotate them.

## The run, per target

Here `sso-integration-agent` means the CLI built from this checkout: `node packages/cli/dist/bin/index.js`.

1. **Plan.** Run `LIVE_TARGET=<target> pnpm plan` (add `LIVE_NAME_ID_FORMAT=email` for SAML). It prints the runbook, with the test app's entity ID `urn:sso-integration-agent:live-test`, its ACS URL `https://localhost:8443/saml/acs` and its redirect URI `https://localhost:8443/oidc/callback` filled in.
2. **Console.** Follow every IdP step in order. For each step, record `matched`, `differs: <what the console showed>` or `missing: <what wasn't there>`. Pay attention to steps that print a `Note:`, because their path isn't confirmed by the vendor page. Take a screenshot of anything that differs.
3. **Handoff.** Save what the runbook's "Hand to the app" section lists:
   - SAML: the IdP metadata XML, as a file outside the repo.
   - OIDC: the client ID and issuer. If there is a client secret, the owner puts it in `LIVE_CLIENT_SECRET`.
4. **Verify before the first sign-in.**
   - SAML: `sso-integration-agent verify --protocol saml --idp <idp> --idp-metadata <file> --entity-id urn:sso-integration-agent:live-test --acs-url https://localhost:8443/saml/acs --name-id-format email`.
   - OIDC: run `pnpm run server` once so it saves `openid-configuration.json`, then run `sso-integration-agent verify --protocol oidc --idp <idp> --discovery <that file> --client-id <id> --issuer <issuer>`.
   - The expected verdict is `ready-to-test`.
5. **Sign in.** Run `LIVE_TARGET=<target> LIVE_IDP_METADATA=<file> pnpm signin` (SAML), or the same with `LIVE_ISSUER` and `LIVE_CLIENT_ID` (OIDC). Add `LIVE_HEADED=1` if the test user has MFA. It must exit 0: the app accepted the sign-in and verify said `working`. If it stops at the IdP, read the IdP's sign-in log before changing anything: Okta's System Log (Reports > System Log, filter `outcome.result eq "FAILURE"`) and Entra's sign-in logs name the reason, such as an unknown user, a wrong password or an MFA requirement.
6. **Negative test.** Break one value in the console, run the sign-in again, then put the value back:
   - SAML: add a trailing slash to the Identifier / Audience URI / Entity ID.
   - OIDC: change the redirect URI's port.

   Expected results:
   - SAML: the IdP issues the assertion, the app rejects it, and verify fails the audience check with a fix that names the console field. (Entra may instead refuse at the IdP with an AADSTS error. Triage the code shown and check that it names the cause.)
   - OIDC: the IdP shows a redirect URI error before any token. Triage the error and check the diagnosis.

   To triage, use the `triage_error` tool from the MCP server (an agent session with the plugin installed has it). Or run `sso-integration-agent audit --text "<code and message>"`, which needs an Anthropic API key.
7. **Clean up.** Delete the app integration from the tenant.

## Runs so far

| Target | Date | Result | Notes |
|---|---|---|---|
| `okta-saml` | 2027-01-01 | app accepted · verify `working` (11 pass, 0 fail, 0 warn) | Integrator Free Plan org; password-only authentication policy on the test app |
| `entra-saml` | 2027-01-01 | app accepted · verify `working` (11 pass, 0 fail, 0 warn) | An admin account with Authenticator MFA, run with `LIVE_HEADED=1`. The Name ID used `user.userprincipalname` in email format |

Neither run recorded the console steps one by one or ran the negative test, so the guides stay `vendor-docs` until a full run does.

The runs found four driver bugs, all fixed: Entra can reload its username page (`sso_reload=true`) after the first Next; its password page has a back arrow with the same id as the "Stay signed in?" No button; a Sign in click can land on a page that is re-rendering; and `pnpm server` is a built-in pnpm command (use `pnpm run server`).

## Results

Record one block per target in the PR or issue that reports the run. Leave out tokens, assertions, passwords, tenant IDs and user names.

```text
Target:            okta-saml
Date / tester:     2026-12-20 / <agent or person>
Harness selftest:  PASSED
Plan steps:        1 matched · 2 matched · 3 differs: field is now labelled "…" · …
Verify (before):   ready-to-test (N pass, N warn) — warnings: …
Sign-in:           app accepted · verify working (N pass, N warn)
Negative test:     audience slash → app rejected · verify fail: audience … · triage: …
Verdict:           PASS / FAIL — and what has to change (guide step, check, or harness)
```

A `differs` or `missing` step is a fix to the guide in `packages/core/src/setup/guides/`, in the same PR as the result. Mark the guide `live-tenant` only when every step matched after that fix.
