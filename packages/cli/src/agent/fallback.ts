import type Anthropic from "@anthropic-ai/sdk";

type Block = Anthropic.Beta.BetaContentBlock;

/** A server-tool result block (`web_search_tool_result`, `web_fetch_tool_result`, ...). */
function isServerToolResult(b: Block): b is Block & { tool_use_id: string } {
  return (
    b.type.endsWith("_tool_result") &&
    "tool_use_id" in b &&
    typeof (b as { tool_use_id?: unknown }).tool_use_id === "string"
  );
}

/**
 * Prepares an assistant turn to be sent back. After a server-side fallback, the declined model's
 * output before the final `fallback` block is an allow-list: only text, earlier fallback blocks and
 * server_tool_use paired with its result are kept, so new API block types are never resent from it.
 * Send no `tool_result` for a dropped `tool_use`. Content without a fallback is returned as-is.
 */
export function contentForResend(content: Block[]): Block[] {
  const last = content.map((b) => b.type).lastIndexOf("fallback");
  if (last === -1) return content;

  const before = content.slice(0, last);
  const serverUseIds = new Set(
    before.flatMap((b) => (b.type === "server_tool_use" ? [b.id] : []))
  );
  const resultIds = new Set(before.filter(isServerToolResult).map((b) => b.tool_use_id));

  const kept = before.filter((b) => {
    if (b.type === "text" || b.type === "fallback") return true;
    if (b.type === "server_tool_use") return resultIds.has(b.id);
    if (isServerToolResult(b)) return serverUseIds.has(b.tool_use_id);
    return false;
  });
  return [...kept, ...content.slice(last)];
}
