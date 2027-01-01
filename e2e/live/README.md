# Live-tenant tests

A test app and a browser driver for proving the setup and verify workflow against real identity providers. The test app (`server.mjs`) is a SAML service provider and an OIDC client in one HTTPS server on `https://localhost:8443`. The driver (`signin.mjs`) signs a test user in through the IdP's real sign-in page, then runs `sso-integration-agent verify` on what the app received.

The test app does what a real app does with a sign-in. `@node-saml/node-saml` checks the SAML signature, audience, issuer and time window. `openid-client` checks the ID token's signature, issuer, audience, nonce and expiry, with PKCE. A run passes only when the app accepts the sign-in **and** verify's verdict is `working`.

The IdP never needs to reach localhost. The SAML response is posted by the browser, and the OIDC code exchange goes from this machine to the IdP.

The full protocol for testers, including which accounts are needed and what to record, is in [docs/testing/live-tenants.md](../../docs/testing/live-tenants.md).

## Setup

```bash
pnpm install && pnpm build        # from the repo root: the harness uses packages/*/dist
cd e2e/live && pnpm install
pnpm selftest               # mock IdPs on this machine; must print SELFTEST PASSED
```

`pnpm selftest` runs the whole harness against a mock SAML IdP that signs with `xml-crypto`, and against `oidc-provider` on HTTPS. It has three cases: SAML that works, SAML with the wrong audience (the app must reject it and verify must fail the audience check), and OIDC that works. It proves the plumbing, not any vendor's behaviour.

If Playwright's own browser isn't installed, set `LIVE_CHROMIUM_PATH` to a Chromium binary. In Claude Code cloud sessions that's `/opt/pw-browsers/chromium`.

## Running against a tenant

| Variable | For | Meaning |
|---|---|---|
| `LIVE_TARGET` | all | `entra-saml`, `entra-oidc`, `okta-saml`, `okta-oidc` or `google-saml` |
| `LIVE_USERNAME`, `LIVE_PASSWORD` | all | the IdP **test user** (never an admin). Set them in the environment; never put them in a file in the repo or paste them in chat |
| `LIVE_IDP_METADATA` | SAML | path to the IdP metadata XML downloaded from the console |
| `LIVE_SP_ENTITY_ID` | SAML | default `urn:sso-integration-agent:live-test` |
| `LIVE_NAME_ID_FORMAT` | SAML | e.g. `email` |
| `LIVE_ISSUER`, `LIVE_CLIENT_ID` | OIDC | from the app's handoff values |
| `LIVE_CLIENT_SECRET` | OIDC | web apps only; a secret, same rules as the password |
| `LIVE_HEADED` | all | `1` opens the browser window so you can answer MFA yourself (see below) |
| `LIVE_PORT` | all | default `8443` |
| `LIVE_OUT_DIR` | all | default `out/<target>-<time>` (git-ignored) |

```bash
LIVE_TARGET=okta-saml LIVE_NAME_ID_FORMAT=email pnpm plan   # the runbook, with this app's values filled in
# ...follow it in the admin console, save the IdP metadata...
read "LIVE_USERNAME?Test user: " && export LIVE_USERNAME      # zsh; in bash: read -p "Test user: " LIVE_USERNAME
read -s "LIVE_PASSWORD?Password: " && export LIVE_PASSWORD && echo
LIVE_TARGET=okta-saml LIVE_NAME_ID_FORMAT=email LIVE_IDP_METADATA=~/okta-idp.xml pnpm signin
```

`read -s` keeps the password off the screen and out of your shell history. The two variables last only for that terminal window, so run the `read` lines again in a new one. Type the username exactly as the IdP shows it: a typo fails at the password step with a generic "Unable to sign in" (Okta) rather than "user not found".

`pnpm run server` starts the test app alone (plain `pnpm server` runs a built-in pnpm command instead), for a sign-in by hand. Its SP metadata is at `/saml/metadata`.

Each run writes these files to the output directory:

- a screenshot of every page;
- what the app received: `saml-response.xml`, or `openid-configuration.json` and `id-token.jwt`;
- `summary.json`, holding the app's result and verify's full result.

These files hold the test user's identity. Keep them out of commits and PRs: quote check results, not tokens or assertions.

A sign-in that stops at MFA, a consent screen the driver doesn't recognise, or a "more information required" page fails after two minutes. The screenshots show where it stopped, and the IdP's sign-in log gives the reason. For an unattended run, fix the tenant (see the protocol) rather than the driver.

### MFA: `LIVE_HEADED=1`

When the account has MFA (for example an Entra admin with Authenticator number matching), run with `LIVE_HEADED=1`. The browser window opens and the driver types the username and password as usual. On Entra's "Verify your identity" page it picks the first method offered (an Authenticator request, then a code, text or call), so the prompt goes straight to your phone. After that it leaves the window to you: answer the prompt, and the run waits up to 5 minutes for the browser to come back to the test app. It still answers Entra's "Stay signed in?" with No, so the test leaves no session behind.

