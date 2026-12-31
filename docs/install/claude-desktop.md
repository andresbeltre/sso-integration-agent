# Install in Claude Desktop

> **Tested: pending maintainer verification.** These steps follow the official Claude Desktop docs; the end-to-end run has not been confirmed yet.

Requires Node.js 20 or later installed on your machine (`node` and `npx` on your `PATH`).

## Configure

1. In Claude Desktop, open **Claude menu > Settings… > Developer** and click **Edit Config**. This opens `claude_desktop_config.json`:
   - macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
   - Windows: `%APPDATA%\Claude\claude_desktop_config.json`
   - Linux: `~/.config/Claude/claude_desktop_config.json`
2. Add the server under `mcpServers` (merge with any servers already there):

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

3. Quit Claude Desktop completely and start it again. The config is read only at startup.

Optional environment variables go in `env`:

```json
{
  "mcpServers": {
    "sso-integration-agent": {
      "command": "npx",
      "args": ["-y", "@sso-integration-agent/mcp@latest"],
      "env": { "SSO_INTEGRATION_AGENT_ALLOWED_DIRS": "/Users/you/sso-cases" }
    }
  }
}
```

`SSO_INTEGRATION_AGENT_ALLOWED_DIRS` limits which folders the server may read (absolute paths, `:`-separated on macOS/Linux, `;` on Windows). `SSO_INTEGRATION_AGENT_MASK` turns masking off; read [docs/privacy.md](../privacy.md) first.

## From source

```bash
git clone https://github.com/andresbeltre/sso-integration-agent.git
cd sso-integration-agent
corepack enable   # once, if pnpm isn't installed
pnpm install
pnpm build
pnpm check:mcp   # should print: MCP ROUNDTRIP OK (<n> tools)
echo "$PWD/packages/mcp/dist/bin/stdio.js"   # the absolute path for the config
```

Then use `node` and that absolute path:

```json
{
  "mcpServers": {
    "sso-integration-agent": {
      "command": "node",
      "args": ["/Users/you/sso-integration-agent/packages/mcp/dist/bin/stdio.js"]
    }
  }
}
```

On Windows, escape backslashes in JSON: `"C:\\Users\\you\\sso-integration-agent\\packages\\mcp\\dist\\bin\\stdio.js"`.

## Which files it can read

Paths must be absolute. The Claude Desktop docs don't say whether it shares MCP roots. If the app supports MCP roots, the server reads only inside the folders the app shares, and refuses every read until it has them; if the app supports roots but shares no folders, every read is refused with "the client shared no folders (MCP roots)". If the app does not support roots, the server can read any absolute path your user account can read. Set `SSO_INTEGRATION_AGENT_ALLOWED_DIRS` to limit it either way. Details: [docs/privacy.md](../privacy.md#path-rules).

## Verify

1. After the restart, click the "Add files, connectors, and more" control in the chat box, then **Connectors > Manage connectors**, and select `sso-integration-agent`: its tools are listed.
2. Ask, with the absolute path of your clone:

   > Use the sso-integration-agent tools to audit /Users/you/sso-integration-agent/fixtures/okta/saml-response-audience-mismatch.xml against /Users/you/sso-integration-agent/fixtures/okta/sp-metadata.xml.

3. Approve the tool calls when asked. You should see `load_artifact`, `parse_saml_response`, `parse_sp_metadata` and `compare_metadata`, and an answer naming an **audience mismatch**: the assertion's audience is `https://app.example.com/` (trailing slash) but the SP entity ID is `https://app.example.com`. The NameID appears masked as `s***@example.org`.

## Troubleshooting

- **Server not listed:** check the JSON is valid and that you fully quit the app (not just closed the window). Logs: `~/Library/Logs/Claude/mcp.log` and `mcp-server-sso-integration-agent.log` (macOS), `%APPDATA%\Claude\logs` (Windows).
- **`ENOENT` with `${APPDATA}` in the path (Windows):** add `"APPDATA": "C:\\Users\\you\\AppData\\Roaming"` to `env` and make sure npm is installed globally (`npm install -g npm`), as the docs advise.
- **"the client shared no folders (MCP roots)" or "outside the folders the client shared (MCP roots)":** the app supports MCP roots and the file is not inside a folder it shares. Open the file's folder as the workspace or project, or move the file into it.
- **"only absolute paths are accepted":** give the full path.
- **"Unknown artifact_id":** the server restarted; load the file again by path.

## Sources

- Connect to local MCP servers: https://modelcontextprotocol.io/docs/develop/connect-local-servers (config file locations, `mcpServers` format, restart, logs, Windows `APPDATA`)
- Getting started with local MCP servers on Claude Desktop: https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop (Settings > Developer > Edit Config, Connectors menu, tool approval)
