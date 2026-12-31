import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { createServer } from "../src/server.js";
import { renderPrompt } from "../src/prompts.js";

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

function textOf(result: Awaited<ReturnType<Client["getPrompt"]>>): string {
  expect(result.messages).toHaveLength(1);
  const message = result.messages[0];
  expect(message?.role).toBe("user");
  expect(message?.content.type).toBe("text");
  return message?.content.type === "text" ? message.content.text : "";
}

describe("mcp prompts", () => {
  it("prompts name their inputs and tools, refuse bad requests and word privacy to fit the tools", async () => {
    // each prompt names its inputs and tools, and blank options are ignored
    {
      // each prompt names its inputs and tools
      // lists the flow prompts
      {
        const { prompts } = await client.listPrompts();
        expect(prompts.map((p) => p.name)).toEqual([
          "triage_screenshot", "audit_files", "next_evidence", "plan_integration", "verify_integration",
        ]);
        const audit = prompts.find((p) => p.name === "audit_files");
        expect(audit?.arguments?.find((a) => a.name === "paths")?.required).toBe(true);
      }
      // plan prompt names plan_integration and verify_integration
      {
        const result = await client.getPrompt({
          name: "plan_integration",
          arguments: { idp: "Okta", protocol: "saml", app: "SP metadata at /tmp/sp.xml" },
        });
        const text = textOf(result);
        expect(text).toContain("/tmp/sp.xml");
        expect(text).toContain("plan_integration");
        expect(text).toContain("verify_integration");
      }
      // verify prompt lists paths and requires them
      {
        const result = await client.getPrompt({
          name: "verify_integration",
          arguments: { protocol: "oidc", paths: "/tmp/disc.json, /tmp/id.jwt" },
        });
        const text = textOf(result);
        expect(text).toContain("/tmp/disc.json");
        expect(text).toContain("verify_integration");
        expect(() => renderPrompt("verify_integration", { protocol: "saml", paths: " , " })).toThrow();
      }
      // triage prompt includes details and triage_error
      {
        const result = await client.getPrompt({
          name: "triage_screenshot",
          arguments: { details: "AADSTS50105 on login.microsoftonline.com" },
        });
        const text = textOf(result);
        expect(text).toContain("AADSTS50105");
        expect(text).toContain("triage_error");
        expect(text).toContain("crop");
      }
      // audit prompt lists paths
      {
        const result = await client.getPrompt({
          name: "audit_files",
          arguments: { paths: "/tmp/a.xml\n/tmp/b.xml" },
        });
        const text = textOf(result);
        expect(text).toContain("/tmp/a.xml");
        expect(text).toContain("/tmp/b.xml");
        expect(text).toContain("load_artifact");
        expect(text).toContain("generate_diagnosis_report");
      }
      // next_evidence prompt names evidence sources
      {
        const text = textOf(await client.getPrompt({ name: "next_evidence", arguments: {} }));
        expect(text).toContain("HAR");
        expect(text).toContain("Okta System Log");
        expect(text).toContain("collect_evidence_instructions");
      }
      // whitespace-only optional args are treated as absent
      {
        const triage = JSON.stringify(renderPrompt("triage_screenshot", { details: "   " }));
        expect(triage).not.toContain("Details from the user");
        const audit = JSON.stringify(renderPrompt("audit_files", { paths: "/x", context: "  " }));
        expect(audit).not.toContain("Context from the user");
        const ev = JSON.stringify(renderPrompt("next_evidence", { situation: " ", idp: "\t" }));
        expect(ev).not.toContain("What is known");
      }
  
    }
    // bad requests are errors and privacy wording fits the tools
    {
      // bad prompt requests are errors
      // audit_files with missing or unusable paths is an error
      await expect(client.getPrompt({ name: "audit_files" })).rejects.toMatchObject({ code: -32602 });
      for (const paths of [",", "\n", " , \n "]) {
        await expect(client.getPrompt({ name: "audit_files", arguments: { paths } })).rejects.toMatchObject({
          code: -32602,
        });
      }
      // unknown prompt is an error
      await expect(client.getPrompt({ name: "nope" })).rejects.toMatchObject({ code: -32602 });
      // privacy wording depends on load_artifact
      // audit_files asks for confirmation before reading only without load_artifact
      {
        const text = JSON.stringify(renderPrompt("audit_files", { paths: "/x" }, new Set(["lookup_error_code"])));
        expect(text).toContain("confirm");
        expect(text.indexOf("confirm")).toBeLessThan(text.indexOf("read the file"));
        const withTool = JSON.stringify(renderPrompt("audit_files", { paths: "/x" }, new Set(["load_artifact"])));
        expect(withTool).not.toContain("confirm");
      }
      // next_evidence privacy depends on load_artifact
      {
        const withTool = JSON.stringify(renderPrompt("next_evidence", {}, new Set(["load_artifact"])));
        expect(withTool).toContain("by file path");
        const without = JSON.stringify(renderPrompt("next_evidence", {}, new Set()));
        expect(without).not.toContain("by file path");
        expect(without).toContain("AI provider");
        expect(without).toContain("Authorization");
      }
  
    }
  });

});
