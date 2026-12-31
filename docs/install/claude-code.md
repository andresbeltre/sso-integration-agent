# Install in Claude Code

> **Plugin: quick check passed (Dec 31, 2026, version 0.1.1).** The maintainer asked the installed plugin about AADSTS50105 and got the right answer. The file audit under [Verify](#verify) and Option B haven't been confirmed yet. These steps follow Claude Code's official docs, and the commands were checked against `claude` 2.1.325's `--help`.

Requires Node.js 20 or later.

## Option A: the plugin (server + two skills)

The plugin adds the MCP server and two skills: `sso-setup` (plan and verify a new integration) and `sso-audit` (diagnose a broken sign-in). In a Claude Code session:

```
/plugin marketplace add andresbeltre/sso-integration-agent
/plugin install sso-integration-agent@sso-integration-agent
```

`/plugin install` opens the plugin's details in the `/plugin` panel, where you pick the scope and confirm. From a shell instead:

```bash
claude plugin marketplace add andresbeltre/sso-integration-agent
claude plugin install sso-integration-agent@sso-integration-agent
```

On Claude Code 2.1.275 or later you can add the marketplace and install in one step with `/plugin install sso-integration-agent --marketplace andresbeltre/sso-integration-agent` (from a shell, `claude plugin install sso-integration-agent --marketplace andresbeltre/sso-integration-agent` needs 2.1.292 or later). Plugins installed from a shell load at the next start, or after `/reload-plugins`.

The plugin's server appears in `/mcp` as `plugin:sso-integration-agent:tools`. The server is included in the plugin, so it starts without `npx` or a download.

## Option B: the MCP server only

```bash
claude mcp add --transport stdio --scope user sso-integration-agent -- npx -y @sso-integration-agent/mcp@latest
```

`--scope` is `local` (default: this project, only you), `project` (written to `.mcp.json` in the project root, shared through version control; Claude Code asks for approval before using it) or `user` (all your projects). Everything after `--` is the command that starts the server.

To restrict reads to certain folders, add `-e` (keep another option between `-e` and the server name, or the name is read as another `KEY=value` pair):

```bash
claude mcp add -e SSO_INTEGRATION_AGENT_ALLOWED_DIRS=/Users/you/sso-cases --transport stdio --scope user sso-integration-agent -- npx -y @sso-integration-agent/mcp@latest
```

The same server as JSON (for `.mcp.json`, or `claude mcp add-json sso-integration-agent '<json>'`):

```json
{
  "mcpServers": {
    "sso-integration-agent": {
      "command": "npx",
      "args": ["-y", "@sso-integration-agent/mcp@latest"]
    }
  }
}
```

## From source

```bash
git clone https://github.com/andresbeltre/sso-integration-agent.git
cd sso-integration-agent
corepack enable   # once, if pnpm isn't installed
pnpm install
pnpm build
pnpm check:mcp   # should print: MCP ROUNDTRIP OK (<n> tools)
claude mcp add --transport stdio --scope user sso-integration-agent -- node "$PWD/packages/mcp/dist/bin/stdio.js"
```

The plugin runs the server it was installed with, so to run your own changes use this `claude mcp add` command instead of Option A.

## Which files it can read

Claude Code answers the server's MCP roots request with the folder you started `claude` in, plus any folders added with `--add-dir`, `/add-dir` or the `additionalDirectories` setting. The server reads only inside those folders, and only by absolute path. To audit a file elsewhere, start Claude Code in its folder or run `/add-dir <folder>` first. Details: [docs/privacy.md](../privacy.md#path-rules).

## Verify

1. Run `claude mcp list`; `sso-integration-agent` should show `✔ Connected` (or check `/mcp` inside a session: the server's row has a checkmark).
2. Start `claude` in the cloned `sso-integration-agent` folder (so the fixtures are inside the shared folder) and ask:

   > Use the sso-integration-agent tools to audit fixtures/okta/saml-response-audience-mismatch.xml against fixtures/okta/sp-metadata.xml. Load them by absolute path.

3. You should see calls to `load_artifact` (with absolute paths under your clone), then `parse_saml_response`, `parse_sp_metadata` and `compare_metadata`, and an answer naming an **audience mismatch**: the assertion's audience is `https://app.example.com/` (trailing slash) but the SP entity ID is `https://app.example.com`. The NameID appears masked as `s***@example.org`. With the plugin installed, the tools are named `mcp__plugin_sso-integration-agent_tools__<tool>`.

A quick check without files: ask "What does AADSTS50105 mean? Use sso-integration-agent." You should see `triage_error` or `lookup_error_code` and an answer that the user is not assigned to the application in Entra ID.

## Troubleshooting

- **`Failed to connect`:** run the command by hand (`npx -y @sso-integration-agent/mcp@latest`, or `node /abs/path/packages/mcp/dist/bin/stdio.js`); it should wait silently for input (press Ctrl+C).
- **`Connection closed` (Option B, or a plugin older than 0.1.2):** update the plugin from the `/plugin` menu. For Option B inside a clone of this repo, the start command is missing `@latest`. Without it, `npx` picks the repo's own copy of the package and fails. Use `@sso-integration-agent/mcp@latest`, or start Claude Code in another folder and add the clone with `--add-dir`.
- **Slow first start with `npx`:** raise the startup timeout, for example `MCP_TIMEOUT=60000 claude` (the default is 30 seconds).
- **"the client shared no folders (MCP roots)" or "outside the folders the client shared":** the file is outside the folder Claude Code was started in; use `/add-dir`.
- **"only absolute paths are accepted":** ask Claude to use the full path.
- **"Unknown artifact_id":** the server restarted; load the file again by path.

## Sources

- Claude Code MCP: https://code.claude.com/docs/en/mcp (scopes, `claude mcp add` syntax and `-e` ordering, `claude mcp list`, `/mcp`, roots, `MCP_TIMEOUT`)
- Install and manage plugins: https://code.claude.com/docs/en/discover-plugins (`/plugin marketplace add`, `/plugin install name@marketplace`, `--marketplace`, `claude plugin install`)
- Create a marketplace: https://code.claude.com/docs/en/plugin-marketplaces
- Plugin components (bundled MCP servers, `plugin:<plugin>:<server>` naming): https://code.claude.com/docs/en/plugins/components
