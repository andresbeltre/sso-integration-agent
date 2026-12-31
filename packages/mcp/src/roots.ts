import { fileURLToPath } from "node:url";
import type { Server } from "@modelcontextprotocol/sdk/server/index.js";

/** The client's workspace roots as local paths; undefined when it did not declare the `roots` capability. */
export async function listClientRoots(server: Server): Promise<string[] | undefined> {
  if (!server.getClientCapabilities()?.roots) return undefined;
  const { roots } = await server.listRoots();
  return rootUrisToPaths(roots);
}

export function rootUrisToPaths(roots: ReadonlyArray<{ uri: string }>): string[] {
  const paths: string[] = [];
  for (const root of roots) {
    if (!root.uri.startsWith("file://")) continue;
    try {
      paths.push(fileURLToPath(root.uri));
    } catch {
      // Not a local path (for example a remote host): skip it.
    }
  }
  return paths;
}
