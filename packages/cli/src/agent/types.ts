import type Anthropic from "@anthropic-ai/sdk";
import type { DiagnosisReport } from "@sso-integration-agent/core";

export type { PreparedInput as AgentInput } from "./inputs.js";

export interface ToolCall {
  name: string;
  input: Record<string, unknown>;
  result: unknown;
  error?: string;
}

export interface AgentState {
  messages: Anthropic.Beta.BetaMessageParam[];
  toolCalls: ToolCall[];
  iterations: number;
  report: DiagnosisReport | null;
}
