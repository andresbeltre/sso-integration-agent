# SSO Integration Agent

SSO Integration Agent helps you connect an app to an identity provider (IdP) with single sign-on, and then keeps that connection working. It has two halves that share one library:

- **Set up:** from the app's values (or its SAML metadata file), it writes the IdP admin's step-by-step setup in the vendor's own words and menu paths, checks the values before anyone types them in, and lists what the IdP hands back to the app. Then it checks the result, before and after the first test sign-in.
- **Diagnose:** when a sign-in breaks, it reads the error (code, screenshot, SAML response, token, metadata or browser capture), says what is wrong, which side fixes it (the IdP, the app, or the user's access) and which setting to change where.

Covered today: **SAML and OIDC setup** for Microsoft Entra ID and Okta, **SAML setup** for Google Workspace; **diagnosis** for Entra ID, Okta, Google Workspace, AD FS and Ping Identity.

It runs locally in two ways: as an **MCP server** inside the AI app you already use (Claude Code, Claude Desktop, OpenAI Codex, Gemini/Antigravity CLI, Cursor, VS Code + GitHub Copilot), or as a **CLI**. The CLI's `plan` and `verify` commands work offline with no API key; its `audit` command calls Claude with your Anthropic API key. The local process reads your files, and masking hides people's names, emails, user IDs and groups before anything reaches a model.

> **Status: early release (0.1.3).** The packages are on npm as `@sso-integration-agent/*`; the earlier `@sso-auditor/*` packages are deprecated. Setup guides and error-catalog entries are written from vendor docs and not yet confirmed in live tenants; see [setup coverage](docs/setup-coverage.md) and [IdP coverage](docs/idp-coverage.md). To run from source instead:
>
> ```bash
> git clone https://github.com/andresbeltre/sso-integration-agent.git
> cd sso-integration-agent
> corepack enable   # once, if pnpm isn't installed
> pnpm install
> pnpm build
> pnpm check:mcp   # starts the server over stdio; prints MCP ROUNDTRIP OK (<n> tools)
> ```
>
> Then point your AI app at `node /absolute/path/to/sso-integration-agent/packages/mcp/dist/bin/stdio.js` (each [install page](#install-the-mcp-server) has the exact config), or run the CLI with `node packages/cli/dist/bin/index.js plan ...`.

## Quick start

You need [Node.js](https://nodejs.org) 20 or later.

**In your AI app** (no API key). For Claude Code, run this in a terminal:

```bash
claude mcp add --transport stdio --scope user sso-integration-agent -- npx -y @sso-integration-agent/mcp@latest
```

For another app, see [Install the MCP server](#install-the-mcp-server). Then start a new session and ask, for example:

> Plan a SAML setup in Okta for an app called Payroll. Its entity ID is https://payroll.example.com and its ACS URL is https://payroll.example.com/saml/acs. Use sso-integration-agent.

> A user gets AADSTS50105 when signing in. What's wrong and who fixes it? Use sso-integration-agent.

**From the command line** (offline, no API key), without installing anything first:

```bash
npx -y @sso-integration-agent/cli@latest plan --idp okta --protocol saml --name Payroll \
  --entity-id https://payroll.example.com --acs-url https://payroll.example.com/saml/acs --name-id-format email
```

This prints the steps for the Okta admin and what to hand back to the app. After a test sign-in, check the result with [`verify`](#what-it-does). More commands: [Install the CLI](#install-the-cli).

## Where it fits in an SSO integration

Every SSO integration goes through the same stages, whichever IdP and app you connect. This is where the agent comes in at each one, and what you give it:

| Stage | What happens | What the agent does | Tool / command |
|---|---|---|---|
| 1. Requirements | The app's team gives you its SAML metadata, or its entity ID, ACS URL, NameID format and attributes (OIDC: redirect URIs and client type). | Reads the SP metadata locally and fills the values from it. Flags values that will fail: an ACS URL that isn't in the metadata, a trailing-slash entity ID, an underscore in an Okta Single sign-on URL, `http://` redirect URIs. | `plan_integration` · `sso-integration-agent plan` |
| 2. IdP configuration | An IdP admin creates the app in Entra ID, Okta or Google Workspace. | Gives the admin numbered steps with the console's menu paths and field names, filled with this app's values, each citing the vendor page it comes from. | `plan_integration` · `sso-integration-agent plan` |
| 3. Handoff | The IdP's values (SSO URL, issuer, certificate; or client ID, secret and issuer) go back into the app. | Lists which IdP value goes into which app field, and which are secrets. | the plan's handoff list |
| 4. Pre-flight check | Before anyone signs in. | Checks the IdP metadata or OIDC discovery document: endpoints, the signing certificate's dates, and that both sides agree on entity ID, ACS URL or issuer. | `verify_integration` · `sso-integration-agent verify` |
| 5. Test sign-in | A test user signs in. | Checks the real SAML response or ID token: status, issuer, audience, destination, signature, NameID format and validity, or iss, aud, alg, kid and lifetime. Says who fixes each failure. | `verify_integration` · `sso-integration-agent verify` |
| 6. Go-live and after | Real users sign in; certificates roll over; something changes on one side. | Diagnoses a broken sign-in from an error code or screenshot first, then asks for the one piece of evidence that settles it (SAML trace, HAR, IdP log). Re-running the pre-flight check catches an expiring certificate. | `triage_error`, `extract_from_har`, the audit tools · `sso-integration-agent audit` |

### When to pull it in

- **You're onboarding a new app to SSO.** Start at stage 1 with the app's metadata or values. Use the plan as the change ticket's runbook, and give the handoff list to whoever configures the app.
- **Someone else configured the IdP and you need to know it's right before go-live.** Export the IdP metadata (or save the discovery document) and run stage 4, then stage 5 after one test sign-in.
- **A user reports they can't sign in.** Go to stage 6 with the screenshot or error code. Many cases end there.
- **In CI or a change process.** `sso-integration-agent plan` exits 2 when values are missing or wrong, and `sso-integration-agent verify` exits 2 when a check fails, so either can gate a pipeline. Neither calls a model.

What it does not do: it doesn't sign in to your IdP or change its settings (the steps are for a person to follow), and it doesn't verify signature values (the app does that with the IdP's key).

## What it does

**Plan a setup.** Give it the IdP, the protocol and the app's SP metadata:

```bash
sso-integration-agent plan --idp okta --protocol saml --name Payroll --sp-metadata ./sp-metadata.xml --name-id-format email
```

It prints the Okta admin's steps (Applications and Resources > Applications > Create App Integration, then Single sign-on URL, Audience URI (SP Entity ID), Name ID format and the rest, filled with Payroll's values), what to hand back to the app, and any preflight errors. In an AI app, `plan_integration` returns the same plan.

**Check it.** After a test sign-in, give it the IdP metadata and the SAML response:

```bash
sso-integration-agent verify --protocol saml --idp-metadata ./idp-metadata.xml --saml-response ./response.xml --entity-id https://app.example.com
```

With the repo's [`fixtures/okta/saml-response-audience-mismatch.xml`](fixtures/okta/saml-response-audience-mismatch.xml) it fails one check and names the fix:

```
FAIL Audience is the app: Audience is "https://app.example.com/" but should be "https://app.example.com": they differ only by a trailing slash or letter case, and the comparison is exact.
     Fix (idp): Set the IdP's audience / Identifier (Entity ID) field to the SP entity ID, character for character.
```

**Diagnose a broken sign-in from a screenshot.** A user sends a screenshot of an Entra ID error page showing `AADSTS50105`. You give it to your AI app. The app reads the code from the image and calls `triage_error`, which returns, from the error catalog (trimmed):

```json
{
  "match": "exact",
  "confidence": "high",
  "idp": "entra",
  "fixSide": "idp",
  "causes": [
    "Assignment required? is Yes on the enterprise application and the user has no app role assignment.",
    "The user is only a nested member of the assigned group (the article advises not relying on nested group membership)."
  ],
  "fixSteps": [
    {
      "action": "To keep assignment required, assign the user (or a group they are a direct member of); pick an app role, or Default Access if the app exposes no named role.",
      "menuPath": "Microsoft Entra ID > Enterprise apps > All applications > (the app) > Users and groups > Add user/group",
      "pathConfirmed": true
    }
  ],
  "solvableNow": true,
  "sourceUrl": "https://learn.microsoft.com/en-us/troubleshoot/entra/entra-id/app-integration/error-code-aadsts50105-user-not-assigned-role",
  "verification": "vendor-docs"
}
```

The app turns this into an answer. The user isn't assigned to the application in Entra ID, an Entra admin fixes it, and the fix is under Microsoft Entra ID > Enterprise apps > All applications > (the app) > Users and groups. When a screenshot isn't enough, `triage_error` says which evidence to collect next (a SAML-tracer capture, a HAR file, or the IdP's sign-in log) and `collect_evidence_instructions` gives the capture steps.

**Diagnose from files.** Ask the app to audit a SAML response against the SP's metadata, by absolute path:

> Audit /Users/you/cases/saml-response.xml against /Users/you/cases/sp-metadata.xml with sso-integration-agent.

The server loads both files locally (`load_artifact`), parses them, and runs `compare_metadata`. With the repo's [`fixtures/okta/saml-response-audience-mismatch.xml`](fixtures/okta/saml-response-audience-mismatch.xml) it reports:

```
MISMATCH: SP entity ID "https://app.example.com" not in assertion audiences: [https://app.example.com/]. Check for trailing slash or case differences.
```

The model sees the NameID as `s***@example.org` and the name attributes as `person_…` tokens; the raw file stays on your machine. It also handles JWTs (ID and access tokens), IdP and SP metadata, base64 SAML messages and browser HAR captures (only the sign-in parts are extracted).

## Which package do I need?

| You are | Use | What it is |
|---|---|---|
| Using an AI app (Claude Code, Claude Desktop, Codex, Gemini/Antigravity CLI, Cursor, VS Code + Copilot) | [`@sso-integration-agent/mcp`](packages/mcp/README.md) | Local MCP server (`sso-integration-agent-mcp`). Your app's model does the reasoning on your subscription. No API key. |
| Scripting, running in CI, or you have no AI app | [`@sso-integration-agent/cli`](packages/cli/README.md) | `sso-integration-agent plan` and `sso-integration-agent verify` (offline, no key), and `sso-integration-agent audit`, which calls Claude (`claude-opus-5-5` by default) with your Anthropic API key. |
| Building your own tool or agent | [`@sso-integration-agent/core`](packages/core/README.md) | The library: setup guides and planner, integration checks, parsers, error catalog, masking, HAR extraction, tool registry. No network, no AI calls. |

`mcp` and `cli` both depend on `core`; they don't depend on each other.

## Install the MCP server

Every app runs `npx -y @sso-integration-agent/mcp@latest`. Each page has the exact config, the from-source variant, and a verification step using a repo fixture.

| App | One line | Page | Status |
|---|---|---|---|
| Claude Code | `claude mcp add --transport stdio --scope user sso-integration-agent -- npx -y @sso-integration-agent/mcp@latest` | [claude-code.md](docs/install/claude-code.md) | Plugin quick check passed; file audit not confirmed yet |
| Claude Desktop | add `"sso-integration-agent": { "command": "npx", "args": ["-y", "@sso-integration-agent/mcp@latest"] }` under `mcpServers` in `claude_desktop_config.json` | [claude-desktop.md](docs/install/claude-desktop.md) | Tested: pending maintainer verification |
| OpenAI Codex (CLI, IDE extension, app) | `codex mcp add sso-integration-agent -- npx -y @sso-integration-agent/mcp@latest` | [codex.md](docs/install/codex.md) | Untested, written from the official docs |
| Gemini CLI / Antigravity CLI | add the same `mcpServers` entry to `~/.gemini/config/mcp_config.json` (Antigravity) or `~/.gemini/settings.json` (Gemini CLI) | [gemini-cli.md](docs/install/gemini-cli.md) | Untested, written from the official docs |
| Cursor | add `"sso-integration-agent": { "type": "stdio", "command": "npx", "args": ["-y", "@sso-integration-agent/mcp@latest"] }` under `mcpServers` in `~/.cursor/mcp.json` | [cursor.md](docs/install/cursor.md) | Untested, written from the official docs |
| VS Code + GitHub Copilot | add the same `mcpServers` entry (with `"type": "stdio"`) to `~/.copilot/mcp-config.json` | [vscode-copilot.md](docs/install/vscode-copilot.md) | Untested, written from the official docs |

"Tested: pending maintainer verification" means the maintainer will mark the page tested after running it end to end. The "Untested" pages follow each app's official docs (linked at the top of each page), and nobody has confirmed them in the app yet. Reports and fixes are welcome.

### Claude Code plugin

The plugin installs the MCP server plus two skills: `sso-setup` (plan and verify a new integration) and `sso-audit` (diagnose a broken sign-in). In Claude Code:

```
/plugin marketplace add andresbeltre/sso-integration-agent
/plugin install sso-integration-agent@sso-integration-agent
```

The plugin includes the server, so it downloads nothing when it starts. It needs Node.js 20 or later. Details and the one-step `--marketplace` form: [docs/install/claude-code.md](docs/install/claude-code.md).

### ChatGPT

Not supported directly. ChatGPT connects only to remote MCP servers over HTTPS, and SSO Integration Agent ships only a local stdio server. OpenAI's Secure MCP Tunnel (`tunnel-client`) can forward ChatGPT to a local stdio server; that route isn't documented or tested here. See OpenAI's [Connecting custom MCP servers in ChatGPT](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt) and [Secure MCP tunnels](https://developers.openai.com/api/docs/guides/secure-mcp-tunnels.md).

## Install the CLI

```bash
npm install -g @sso-integration-agent/cli

# Setup and checks: offline, no API key
sso-integration-agent plan                       # list the covered IdP and protocol pairs
sso-integration-agent plan --idp entra --protocol saml --name Payroll --sp-metadata sp.xml --name-id-format email
sso-integration-agent plan --idp okta --protocol oidc --name Portal --redirect-uri https://portal.example.com/callback
sso-integration-agent verify --protocol saml --idp-metadata idp.xml --sp-metadata sp.xml --entity-id https://payroll.example.com
sso-integration-agent verify --protocol oidc --discovery openid-configuration.json --id-token id-token.jwt --client-id <client id>

# Diagnosis with Claude
export ANTHROPIC_API_KEY=sk-ant-...
sso-integration-agent audit --text AADSTS50105
sso-integration-agent audit -i saml-response.xml --idp-metadata idp.xml --sp-metadata sp.xml
sso-integration-agent audit --image error.png    # screenshot, sent to Anthropic unmasked
```

Every flag and environment variable is in [packages/cli/README.md](packages/cli/README.md).

## Privacy

- Give files by absolute path. The local process reads them and keeps them in memory. The model sees an `artifact_id`, the detected type and masked results.
- Masking is on by default. It hides people (email local parts, names, user IDs, groups, roles, IPs, phone numbers) and keeps structure (domains, entity IDs, URLs, tenant and client IDs, certificates, timestamps, error codes, attribute names). Checks that need the real values, such as "NameID differs from the expected user only by letter case", run locally and return the verdict, not the values.
- Cookies, `Authorization` headers, passwords, client secrets, tokens, signature values and SAML session indexes are always removed, even with masking off.
- Pasted content and screenshots aren't protected: your AI app has already sent them to its provider.
- The MCP server makes no network calls. The CLI talks only to the Anthropic API. No telemetry.
- The MCP server reads only inside the folders your app shares (MCP roots), when the app supports them. Both the server and the CLI also honour `SSO_INTEGRATION_AGENT_ALLOWED_DIRS` if you set it (except for the CLI's `--image` file). The server refuses files over 10 MB, and HAR files over 100 MB.

Exactly what is masked, kept and removed in each mode: [docs/privacy.md](docs/privacy.md).

## IdP coverage

**Setup guides** (`plan_integration`): Entra ID SAML and OIDC, Okta SAML and OIDC, Google Workspace SAML. Every step cites the vendor page it is written from and uses the vendor's field names; a menu path the page doesn't state is flagged as unconfirmed. All steps: [docs/setup-coverage.md](docs/setup-coverage.md) (generated from the guides).

**Diagnosis:** the error catalog covers **Microsoft Entra ID, Okta, Google Workspace, AD FS and Ping Identity (PingFederate / PingOne)**, plus IdP-neutral SAML 2.0 status codes. Each entry stores the vendor documentation page it was written from, and each IdP has synthetic fixtures in [`fixtures/<idp>/`](fixtures). Each entry carries the label `vendor-docs` (written from the vendor's documentation, not yet checked in a live tenant) or `live-tenant`; when the vendor docs don't state a fix step's admin-console path, the tool output flags that step as unconfirmed.

Per-IdP entry counts, verification levels, unconfirmed counts and every entry with its source link: [docs/idp-coverage.md](docs/idp-coverage.md) (generated from the catalog).

## Repository layout

```
sso-integration-agent/
├── README.md
├── LICENSE                       MIT
├── package.json                  private pnpm workspace root (scripts below)
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── tsconfig.json                 project references: core, cli, mcp
├── tsconfig.base.json
├── vitest.config.ts
├── .env.example                  CLI environment variables
├── .gitignore
├── .claude-plugin/
│   └── marketplace.json          makes this repo a Claude Code plugin marketplace
├── packages/
│   ├── core/                     @sso-integration-agent/core (library, no bin)
│   │   ├── README.md
│   │   ├── src/
│   │   │   ├── index.ts          public API
│   │   │   ├── method.ts         AUDIT_METHOD (CLI system prompt) and SETUP_METHOD; both are the MCP instructions
│   │   │   ├── session.ts        AuditSession: artifact store + masker + path policy
│   │   │   ├── types.ts          shared types (InputType, DiagnosisReport, ...)
│   │   │   ├── artifacts/        in-memory store, file reading and path rules
│   │   │   ├── masking/          masker, text patterns, per-shape masking
│   │   │   ├── parsers/          SAML, metadata, JWT, input type detection
│   │   │   ├── validators/       time conditions, error-code lookup
│   │   │   ├── catalog/          error catalog, one file per IdP, evidence steps, coverage
│   │   │   ├── setup/            setup guides (one file per IdP), planner, preflight, integration checks
│   │   │   ├── har/              HAR detection and extraction
│   │   │   └── tools/            tool definitions, handlers, registry
│   │   └── tests/
│   ├── mcp/                      @sso-integration-agent/mcp (bin: sso-integration-agent-mcp)
│   │   ├── README.md
│   │   ├── src/                  server.ts (tools, prompts, roots), stdio.ts (bin), index.ts, tools.ts, prompts.ts, roots.ts, version.ts
│   │   └── tests/
│   └── cli/                      @sso-integration-agent/cli (bin: sso-integration-agent)
│       ├── README.md
│       ├── src/                  index.ts (commander), cli.ts (audit), setup-commands.ts (plan, verify), agent/ (Claude loop, inputs), output/
│       └── tests/
├── plugins/
│   └── claude-code/              Claude Code plugin: .mcp.json, plugin manifest, bundled server (generated), sso-setup and sso-audit skills
├── fixtures/                     synthetic test data only
│   ├── entra/ okta/ google/ adfs/ ping/    per-IdP SAML response, metadata, ID token
│   ├── har/                      HAR captures (generated by scripts/gen-har-fixtures.mjs)
│   └── *.xml                     generic SAML responses and metadata used by the demos
├── e2e/live/                     sign-in test harness for live tenants, with an offline self-test
├── scripts/
│   ├── bundle.mjs                bundles the cli and mcp commands into dist/bin, and the plugin's server
│   ├── check-pack.sh             pack all three packages, install the tarballs, smoke-test
│   ├── mcp-roundtrip.mjs         raw JSON-RPC round trip against an MCP stdio server
│   ├── gen-coverage-doc.mjs      writes docs/idp-coverage.md
│   ├── gen-setup-doc.mjs         writes docs/setup-coverage.md
│   ├── gen-har-fixtures.mjs      writes fixtures/har/
│   └── sync-skill.mjs            copies AUDIT_METHOD and SETUP_METHOD into the plugin's skills
└── docs/
    ├── install/                  one page per app
    ├── testing/                  live-tenant test protocol
    ├── privacy.md
    ├── idp-coverage.md           generated
    ├── setup-coverage.md         generated
    └── superpowers/              design spec and implementation plans
```

`fixtures/real/` is gitignored: put real captures there if you must keep them in the checkout, and never commit them.

## Development

Node.js 20 or later, and pnpm. Run `corepack enable` once; it then uses the pnpm version named in `package.json`. npm refuses to install, pack or publish this repo, because `mcp` and `cli` take `core` from the workspace (`workspace:*`) and only pnpm turns that into a real version.

```bash
pnpm install
pnpm build          # tsc -b, then bundles the two commands into packages/{cli,mcp}/dist/bin and the plugin's server (commit that one)
pnpm test           # vitest, all packages; no network, no API calls
pnpm check:mcp      # build, then a stdio round trip against packages/mcp/dist/bin/stdio.js
pnpm check:pack     # pack core, cli and mcp, install the tarballs in a temp project with npm, smoke-test the bins
pnpm sync:skill     # after changing AUDIT_METHOD or SETUP_METHOD in core: regenerate the skills' method blocks
pnpm docs:coverage  # after changing the catalog: regenerate docs/idp-coverage.md
pnpm docs:setup     # after changing a setup guide: regenerate docs/setup-coverage.md
```

To release, bump `version` in the three packages and the plugin together, then run `pnpm install && pnpm -r publish`. It builds each package and publishes core, then mcp and cli, with core's version written into the other two.

Tests fail when the plugin skills, `docs/idp-coverage.md` or `docs/setup-coverage.md` drift from the code, and when a relative link in the docs points to a missing file.

The demos run the CLI against the fixtures and call the Anthropic API, so they need `ANTHROPIC_API_KEY` (in your shell or in a `.env` file at the repo root; see [.env.example](.env.example)):

```bash
pnpm demo:broken   # SAML response with audience, NameID and attribute problems, plus both metadata files
pnpm demo:expired  # expired SAML assertion
pnpm demo:error    # the error code AADSTS50105
```

## Contributing

Issues and pull requests are welcome, especially:

- **Live-tenant runs of the setup guides:** follow a guide in a test tenant, sign in, and report which steps matched the console (and the `verify_integration` result). [docs/testing/live-tenants.md](docs/testing/live-tenants.md) has the protocol and the harness in [`e2e/live`](e2e/live/README.md) does the sign-in. A guide moves to `live-tenant` once a run passes.
- **New setup guides** (AD FS, Ping Identity, Google OIDC), written from the vendor's pages with the same rules as catalog entries.
- **Live-tenant verification** of catalog entries: say which codes you checked, in which IdP, and what you saw. See [docs/idp-coverage.md](docs/idp-coverage.md#contributing-a-verification).
- **Install confirmations** for the untested apps, or fixes to their pages.
- **New catalog entries**, each with the vendor documentation URL it comes from (sources must be on an official vendor or standards host, see `OFFICIAL_SOURCE_HOSTS` in core). Never invent a menu path: if the docs don't state it, mark the step `pathConfirmed: false` with a note.

Before opening a pull request, run `pnpm build && pnpm test && pnpm check:pack`. Use only synthetic data in fixtures and tests, with `example.com`, `example.org` or `example.net` domains; a test fails if a per-IdP fixture contains an email at any other domain.

## License

[MIT](LICENSE). The CLI depends on `@anthropic-ai/sdk`, which is Apache-2.0. The licences of libraries bundled into the commands ship in `dist/bin/THIRD_PARTY_LICENSES.txt`.
