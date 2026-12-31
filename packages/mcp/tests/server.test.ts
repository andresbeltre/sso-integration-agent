import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { AUDIT_METHOD, SETUP_METHOD, TOOL_DEFINITIONS, TOOL_NAMES } from "@sso-integration-agent/core";
import { createServer } from "../src/server.js";
import { toCallToolResult } from "../src/tools.js";
import { VERSION } from "../src/version.js";

let client: Client;
let close: () => Promise<void>;

beforeEach(async () => {
  const server = createServer();
  client = new Client({ name: "test-client", version: "0.0.0" });
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  await Promise.all([server.connect(serverTransport), client.connect(clientTransport)]);
  close = async () => {
    await client.close();
    await server.close();
  };
});

afterEach(async () => {
  await close();
});

function textOf(result: Awaited<ReturnType<Client["callTool"]>>): string {
  const content = result.content as Array<{ type: string; text?: string }>;
  const first = content[0];
  expect(first?.type).toBe("text");
  return first?.text ?? "";
}

describe("mcp server", () => {
  it("lists every tool, sends the method, and reports bad calls", async () => {
    // lists every tool and sends the method as instructions
    // lists every core tool
    {
      const { tools } = await client.listTools();
      expect(tools.map((t) => t.name)).toEqual([...TOOL_NAMES]);
      for (const def of TOOL_DEFINITIONS) {
        const tool = tools.find((t) => t.name === def.name);
        expect(tool?.inputSchema).toEqual(def.input_schema);
        expect(tool?.description).toBe(def.description);
      }
    }
    // sends AUDIT_METHOD and SETUP_METHOD as instructions
    expect(client.getInstructions()).toBe(`${AUDIT_METHOD}\n${SETUP_METHOD}`);
    expect(client.getServerVersion()).toMatchObject({ name: "sso-integration-agent", version: VERSION });
    // bad calls return isError
    // invalid input returns isError
    {
      const result = await client.callTool({ name: "lookup_error_code", arguments: { code: 42 } });
      expect(result.isError).toBe(true);
      expect(textOf(result).startsWith("INVALID_INPUT:")).toBe(true);
    }
    // unknown tool returns isError
    {
      const result = await client.callTool({ name: "no_such_tool", arguments: {} });
      expect(result.isError).toBe(true);
      expect(textOf(result)).toContain("Unknown tool");
    }
    // success without data is still valid JSON text
    expect(toCallToolResult({ success: true, data: undefined } as never).content[0]).toMatchObject({ type: "text", text: "null" });
  });
});
