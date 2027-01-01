import { copyFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path, { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { ListRootsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { createSession } from "@sso-integration-agent/core";
import { rootUrisToPaths } from "../src/roots.js";
import { createServer } from "../src/server.js";

const FIXTURE = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../fixtures/saml-response-valid.xml",
);

let base: string;
let fileA: string;
let fileB: string;
const closers: Array<() => Promise<void>> = [];

beforeAll(() => {
  base = mkdtempSync(join(tmpdir(), "sso-mcp-roots-"));
  for (const d of ["a", "b"]) {
    mkdirSync(join(base, d));
    copyFileSync(FIXTURE, join(base, d, "x.xml"));
  }
  fileA = join(base, "a", "x.xml");
  fileB = join(base, "b", "x.xml");
});

afterAll(() => rmSync(base, { recursive: true, force: true }));

afterEach(async () => {
  while (closers.length) await closers.pop()?.();
});

async function connect(client: Client) {
  // env: {} keeps the developer's SSO_INTEGRATION_AGENT_* variables out of the test.
  const server = createServer({ session: createSession({ env: {} }) });
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  await Promise.all([server.connect(serverTransport), client.connect(clientTransport)]);
  closers.push(async () => {
    await client.close();
    await server.close();
  });
  return server;
}

async function load(client: Client, file: string) {
  const r = await client.callTool({ name: "load_artifact", arguments: { path: file } });
  const text = (r.content as Array<{ text: string }>)[0]!.text;
  return { isError: r.isError === true, text };
}

function rootsClient(roots: () => Promise<{ roots: { uri: string }[] }>) {
  const client = new Client({ name: "c", version: "0.0.0" }, { capabilities: { roots: { listChanged: true } } });
  client.setRequestHandler(ListRootsRequestSchema, roots);
  return client;
}

describe("mcp sessions follow the client's roots", () => {
  it("mcp sessions follow the client's roots", async () => {
    // mcp server session
    {
      // one session per server; without roots support any absolute path loads
      {
        // uses one session for the server lifetime
        {
          const client = new Client({ name: "c", version: "0.0.0" });
          await connect(client);
          const loaded = await load(client, fileA);
          expect(loaded.isError).toBe(false);
          const id = JSON.parse(loaded.text).artifact_id as string;
          const parsed = await client.callTool({ name: "parse_saml_response", arguments: { artifact_id: id } });
          expect(parsed.isError).toBeFalsy();

          const other = new Client({ name: "c2", version: "0.0.0" });
          await connect(other);
          const miss = await other.callTool({ name: "parse_saml_response", arguments: { artifact_id: id } });
          expect(miss.isError).toBe(true);
          expect((miss.content as Array<{ text: string }>)[0]!.text).toContain("Unknown artifact_id");
        }
        // without roots support, any absolute path loads
        {
          const client = new Client({ name: "c", version: "0.0.0" });
          await connect(client);
          expect((await load(client, fileA)).isError).toBe(false);
          expect((await load(client, fileB)).isError).toBe(false);
        }
      }
    }
    while (closers.length) await closers.pop()?.();
    // mcp roots
    {
      // converts file:// roots, follows the client's roots and refuses reads until they arrive
      {
        // converts file:// roots only, decoding escapes
        {
          const uris = ["file:///tmp/my%20case", "https://example.com/x", "file://remote-host/share"];
          expect(rootUrisToPaths(uris.map((uri) => ({ uri })))).toEqual([fileURLToPath("file:///tmp/my%20case")]);

        }
        // follows the client's roots, also when an earlier reply arrives last
        {
          // follows roots/list_changed
          {
            let dir = "a";
            const client = rootsClient(async () => ({ roots: [{ uri: pathToFileURL(join(base, dir)).href }] }));
            await connect(client);
            await vi.waitFor(async () => expect((await load(client, fileA)).isError).toBe(false));
            expect((await load(client, fileB)).text).toContain("outside the folders");
            dir = "b";
            await client.sendRootsListChanged();
            await vi.waitFor(async () => expect((await load(client, fileB)).isError).toBe(false));
            const a = await load(client, fileA);
            expect(a.isError).toBe(true);
            expect(a.text).toContain("outside the folders");
          }
          // the latest roots/list reply wins even when an earlier one arrives last
          {
            const pending: Array<(r: { roots: { uri: string }[] }) => void> = [];
            const client = rootsClient(() => new Promise((resolve) => pending.push(resolve)));
            await connect(client);
            await vi.waitFor(() => expect(pending).toHaveLength(1));
            await client.sendRootsListChanged();
            await vi.waitFor(() => expect(pending).toHaveLength(2));
            pending[1]!({ roots: [{ uri: pathToFileURL(join(base, "b")).href }] });
            await vi.waitFor(async () => expect((await load(client, fileB)).isError).toBe(false));
            pending[0]!({ roots: [{ uri: pathToFileURL(join(base, "a")).href }] }); // stale
            await new Promise((r) => setTimeout(r, 20));
            expect((await load(client, fileB)).isError).toBe(false);
            expect((await load(client, fileA)).text).toContain("outside the folders");
          }

        }
        // refuses reads until roots arrive and when roots/list fails
        {
          // refuses reads until roots arrive
          {
            const client = rootsClient(() => new Promise(() => {}));
            await connect(client);
            const r = await load(client, fileA);
            expect(r.isError).toBe(true);
            expect(r.text).toContain("shared no folders");
          }
          // keeps reads refused when roots/list fails
          {
            const err = vi.spyOn(console, "error").mockImplementation(() => {});
            const client = rootsClient(async () => {
              throw new Error("boom");
            });
            await connect(client);
            await vi.waitFor(() => expect(err).toHaveBeenCalled());
            const r = await load(client, fileA);
            expect(r.isError).toBe(true);
            expect(r.text).toContain("shared no folders");
            err.mockRestore();
          }

        }
      }
    }
  });
});

