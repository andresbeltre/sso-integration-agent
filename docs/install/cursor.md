# Install in Cursor

> **Untested — written from Cursor's official docs ([cursor.com/docs/context/mcp](https://cursor.com/docs/context/mcp)).** Nobody has confirmed these steps in Cursor yet. If you do, please open an issue or pull request.

Requires Node.js 20 or later.

## Configure

Create or edit one of:

- `~/.cursor/mcp.json`: available in every project
- `.cursor/mcp.json` in a project: that project only

```json
{
  "mcpServers": {
    "sso-integration-agent": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@sso-integration-agent/mcp@latest"]
    }
  }
}
```

Optional environment variables go in `env`, for example `"env": { "SSO_INTEGRATION_AGENT_ALLOWED_DIRS": "${userHome}/sso-cases" }` (Cursor expands `${userHome}`, `${workspaceFolder}` and `${env:NAME}`). `SSO_INTEGRATION_AGENT_MASK` turns masking off; read [docs/privacy.md](../privacy.md) first.

The Cursor CLI (`agent`) uses the same configuration.

## From source

```bash
git clone https://github.com/andresbeltre/sso-integration-agent.git
cd sso-integration-agent
corepack enable   # once, if pnpm isn't installed
pnpm install
pnpm build
pnpm check:mcp   # should print: MCP ROUNDTRIP OK (<n> tools)
```

```json
{
  "mcpServers": {
    "sso-integration-agent": {
      "type": "stdio",
      "command": "node",
      "args": ["/Users/you/sso-integration-agent/packages/mcp/dist/bin/stdio.js"]
    }
  }
}
```

## Which files it can read

Cursor lists MCP roots as supported. When it shares roots, the server reads only inside those folders (typically the open project), and only by absolute path. To audit the repo's fixtures, open the cloned `sso-integration-agent` folder in Cursor. Details: [docs/privacy.md](../privacy.md#path-rules).

## Verify

1. Open **Customize** in the sidebar and check that `sso-integration-agent` is enabled. With the CLI: `agent mcp list`, then `agent mcp list-tools sso-integration-agent`.
2. With the cloned `sso-integration-agent` folder open, ask in Agent chat:

   > Use the sso-integration-agent tools to audit fixtures/okta/saml-response-audience-mismatch.xml against fixtures/okta/sp-metadata.xml. Load them by absolute path.

3. Approve the tool calls (Cursor asks by default). You should see `load_artifact`, `parse_saml_response`, `parse_sp_metadata` and `compare_metadata`, and an answer naming an **audience mismatch**: the assertion's audience is `https://app.example.com/` (trailing slash) but the SP entity ID is `https://app.example.com`. The NameID appears masked as `s***@example.org`.

## Troubleshooting

- **Server errors:** Output panel (Cmd+Shift+U / Ctrl+Shift+U) > **MCP Logs**.
- **"outside the folders the client shared (MCP roots)":** open the file's folder as the project.
- **"only absolute paths are accepted":** ask for the full path.

## Sources

- Cursor MCP: https://cursor.com/docs/context/mcp (`mcp.json` locations, `mcpServers` fields, interpolation, roots support, approval, Customize, MCP Logs)
- Cursor CLI MCP: https://cursor.com/docs/cli/mcp (`agent mcp list`, `agent mcp list-tools`)
