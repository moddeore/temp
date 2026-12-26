import {
  EXTERNAL_MCP_TOOLS,
  MCP_PROMPTS,
  MCP_RESOURCES,
  MCP_SERVER_INFO,
  executeMcpTool,
  getMcpPrompt,
  readMcpResource,
} from '../src/mcp/tools';

interface JsonRpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
}

interface VercelReq {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
  on?: (event: string, listener: (chunk?: unknown) => void) => void;
}

interface VercelRes {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => VercelRes;
  json: (payload: unknown) => void;
  end: (chunk?: string) => void;
}

function setCorsHeaders(res: VercelRes) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Content-Type, Accept, Authorization, mcp-session-id, mcp-protocol-version'
  );
  res.setHeader('Access-Control-Expose-Headers', 'mcp-session-id');
}

async function readBody(req: VercelReq): Promise<unknown> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      return req.body.length > 0 ? JSON.parse(req.body) : null;
    }
    return req.body;
  }
  if (!req.on) return null;
  const raw = await new Promise<string>((resolve, reject) => {
    const chunks: string[] = [];
    req.on!('data', (chunk) => chunks.push(String(chunk)));
    req.on!('end', () => resolve(chunks.join('')));
    req.on!('error', reject);
  });
  return raw.trim() ? JSON.parse(raw) : null;
}

function rpcResult(id: string | number | null, result: unknown) {
  return {
    jsonrpc: '2.0',
    id,
    result,
  };
}

function rpcError(id: string | number | null, code: number, message: string, data?: unknown) {
  return {
    jsonrpc: '2.0',
    id,
    error: {
      code,
      message,
      ...(data !== undefined ? { data } : {}),
    },
  };
}

function handleSingleRpc(msg: JsonRpcRequest): unknown | null {
  if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    return rpcError(msg?.id ?? null, -32600, 'Invalid JSON-RPC 2.0 request.');
  }

  const hasId = msg.id !== undefined && msg.id !== null;
  const id = hasId ? msg.id! : null;
  const params = msg.params && typeof msg.params === 'object' ? msg.params : {};

  switch (msg.method) {
    case 'initialize': {
      const requested = typeof params.protocolVersion === 'string' ? params.protocolVersion : '';
      const protocolVersion = (
        MCP_SERVER_INFO.supportedProtocolVersions as readonly string[]
      ).includes(requested)
        ? requested
        : MCP_SERVER_INFO.protocolVersion;

      return rpcResult(id, {
        protocolVersion,
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
          prompts: { listChanged: false },
        },
        serverInfo: {
          name: MCP_SERVER_INFO.name,
          title: MCP_SERVER_INFO.title,
          version: MCP_SERVER_INFO.version,
        },
        instructions:
          'Use these tools and resources to inspect Mod Deore’s portfolio: profile, education, 8 AI/ML & full-stack projects, skills, MITAOE internship experience, hackathons, events, certifications, and contact information.',
      });
    }

    case 'notifications/initialized':
    case 'notifications/cancelled':
      return null;

    case 'ping':
      return rpcResult(id, {});

    case 'tools/list':
      return rpcResult(id, {
        tools: EXTERNAL_MCP_TOOLS.map((tool) => ({
          name: tool.name,
          title: tool.title,
          description: tool.description,
          inputSchema: tool.inputSchema,
        })),
      });

    case 'tools/call': {
      const toolName = typeof params.name === 'string' ? params.name : '';
      const toolArgs =
        params.arguments && typeof params.arguments === 'object'
          ? (params.arguments as Record<string, unknown>)
          : {};

      const registered = EXTERNAL_MCP_TOOLS.find((t) => t.name === toolName);
      if (!registered) {
        return rpcError(id, -32602, `Unknown tool: ${toolName}`, {
          availableTools: EXTERNAL_MCP_TOOLS.map((t) => t.name),
        });
      }

      const { result, isError } = executeMcpTool(toolName, toolArgs);
      return rpcResult(id, {
        content: [
          {
            type: 'text',
            text: JSON.stringify(result, null, 2),
          },
        ],
        structuredContent: result,
        isError: Boolean(isError),
      });
    }

    case 'resources/list':
      return rpcResult(id, { resources: MCP_RESOURCES });

    case 'resources/read': {
      const uri = typeof params.uri === 'string' ? params.uri : '';
      const read = readMcpResource(uri);
      if (!read) {
        return rpcError(id, -32002, `Resource not found: ${uri}`, {
          availableResources: MCP_RESOURCES.map((r) => r.uri),
        });
      }
      return rpcResult(id, read);
    }

    case 'prompts/list':
      return rpcResult(id, { prompts: MCP_PROMPTS });

    case 'prompts/get': {
      const promptName = typeof params.name === 'string' ? params.name : '';
      const promptArgs =
        params.arguments && typeof params.arguments === 'object'
          ? (params.arguments as Record<string, string>)
          : {};
      const prompt = getMcpPrompt(promptName, promptArgs);
      if (!prompt) {
        return rpcError(id, -32602, `Unknown prompt: ${promptName}`, {
          availablePrompts: MCP_PROMPTS.map((p) => p.name),
        });
      }
      return rpcResult(id, prompt);
    }

    default:
      if (!hasId) return null;
      return rpcError(id, -32601, `Method not found: ${msg.method}`);
  }
}

export default async function handler(req: VercelReq, res: VercelRes) {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method === 'DELETE') {
    res.status(204).end();
    return;
  }

  if (req.method === 'GET') {
    res.status(200).json({
      status: 'online',
      transport: 'streamable-http (json-rpc 2.0)',
      serverInfo: MCP_SERVER_INFO,
      capabilities: ['tools', 'resources', 'prompts'],
      tools: EXTERNAL_MCP_TOOLS.map((t) => ({
        name: t.name,
        title: t.title,
        description: t.description,
      })),
      resources: MCP_RESOURCES,
      prompts: MCP_PROMPTS,
      usage: {
        method: 'POST',
        contentType: 'application/json',
        sampleInitialize: {
          jsonrpc: '2.0',
          id: 1,
          method: 'initialize',
          params: {
            protocolVersion: MCP_SERVER_INFO.protocolVersion,
            capabilities: {},
            clientInfo: { name: 'example-client', version: '1.0.0' },
          },
        },
        sampleListTools: {
          jsonrpc: '2.0',
          id: 2,
          method: 'tools/list',
          params: {},
        },
      },
    });
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json(rpcError(null, -32600, `Method ${req.method} not allowed. Use POST or GET.`));
    return;
  }

  let payload: unknown;
  try {
    payload = await readBody(req);
  } catch {
    res.status(400).json(rpcError(null, -32700, 'Parse error: invalid JSON body.'));
    return;
  }

  if (Array.isArray(payload)) {
    const responses = payload
      .map((entry) => handleSingleRpc(entry as JsonRpcRequest))
      .filter((item) => item !== null);
    if (responses.length === 0) {
      res.status(202).end();
      return;
    }
    res.status(200).json(responses);
    return;
  }

  const response = handleSingleRpc(payload as JsonRpcRequest);
  if (response === null) {
    res.status(202).end();
    return;
  }

  res.status(200).json(response);
}
