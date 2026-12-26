export interface McpJsonSchemaProperty {
  type: 'string' | 'number' | 'boolean' | 'array' | 'object';
  description: string;
  enum?: string[];
}

export interface McpToolDefinition {
  name: string;
  title: string;
  description: string;
  category: 'data' | 'action';
  exposeExternally: boolean;
  inputSchema: {
    type: 'object';
    properties: Record<string, McpJsonSchemaProperty>;
    required?: string[];
    additionalProperties?: boolean;
  };
}

export interface McpResourceDefinition {
  uri: string;
  name: string;
  description: string;
  mimeType: string;
}

export interface McpPromptDefinition {
  name: string;
  description: string;
  arguments: Array<{
    name: string;
    description: string;
    required?: boolean;
  }>;
}

export interface ToolCallTrace {
  id: string;
  name: string;
  args: Record<string, unknown>;
  result: unknown;
  durationMs: number;
  isError?: boolean;
}

export interface AgentUiAction {
  type: 'navigate' | 'open_resume';
  target: string;
  label: string;
}

export type AgentMode = 'gemini' | 'local';

export interface AgentChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  toolCalls?: ToolCallTrace[];
  uiActions?: AgentUiAction[];
  mode?: AgentMode;
  notice?: string;
}

export interface AgentHistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

export interface AgentApiResponse {
  reply: string;
  toolCalls: ToolCallTrace[];
  uiActions: AgentUiAction[];
  mode: AgentMode;
  suggestions: string[];
  notice?: string;
  model?: string;
}
