import { runLocalMcpAgent } from '../src/mcp/localAgent';
import { MCP_TOOLS, executeMcpTool } from '../src/mcp/tools';
import type {
  AgentApiResponse,
  AgentHistoryItem,
  AgentUiAction,
  ToolCallTrace,
} from '../src/mcp/types';

interface VercelReq {
  method?: string;
  body?: unknown;
  on?: (event: string, listener: (chunk?: unknown) => void) => void;
}

interface VercelRes {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => VercelRes;
  json: (payload: unknown) => void;
  end: (chunk?: string) => void;
}

interface GeminiPart {
  text?: string;
  functionCall?: {
    name: string;
    args?: Record<string, unknown>;
  };
  functionResponse?: {
    name: string;
    response: Record<string, unknown>;
  };
}

interface GeminiContent {
  role: 'user' | 'model' | 'function';
  parts: GeminiPart[];
}

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      role?: 'model';
      parts?: GeminiPart[];
    };
  }>;
  error?: { message?: string };
}

const SYSTEM_INSTRUCTION = `You are Mod Deore's official Portfolio MCP Agent embedded on his portfolio website.
You have access to Model Context Protocol (MCP) tools representing Mod Deore's live, verified portfolio data and UI actions.

Rules:
- ALWAYS use the provided MCP tools to fetch facts (projects, skills, CGPA, internship, hackathons, events, certifications, contact info) rather than guessing or inventing details.
- Never fabricate metrics, URLs, employers, or skills that do not appear in tool responses.
- When a visitor asks to jump/scroll/go to a section (home, about, experience, skills, projects, programming, hackathons, events, affiliations, mcp-agent, contact), call navigate_to_section.
- When a visitor asks for Mod's resume/CV PDF, call open_resume.
- Format answers cleanly in concise Markdown using **bold** highlights, bullet points, inline \`code\` for technologies, and [link text](url) for links.
- Be helpful, friendly, and recruiter-ready.`;

const GEMINI_FUNCTION_DECLARATIONS = MCP_TOOLS.map((tool) => ({
  name: tool.name,
  description: tool.description,
  parameters: {
    type: 'OBJECT',
    properties: Object.fromEntries(
      Object.entries(tool.inputSchema.properties).map(([key, prop]) => [
        key,
        {
          type: prop.type.toUpperCase(),
          description: prop.description,
          ...(prop.enum ? { enum: prop.enum } : {}),
        },
      ])
    ),
    ...(tool.inputSchema.required && tool.inputSchema.required.length > 0
      ? { required: tool.inputSchema.required }
      : {}),
  },
}));

function setCorsHeaders(res: VercelRes) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
}

async function readBody(req: VercelReq): Promise<Record<string, unknown>> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      return req.body.length > 0 ? (JSON.parse(req.body) as Record<string, unknown>) : {};
    }
    return req.body as Record<string, unknown>;
  }
  if (!req.on) return {};
  const raw = await new Promise<string>((resolve, reject) => {
    const chunks: string[] = [];
    req.on!('data', (chunk) => chunks.push(String(chunk)));
    req.on!('end', () => resolve(chunks.join('')));
    req.on!('error', reject);
  });
  return raw.trim() ? (JSON.parse(raw) as Record<string, unknown>) : {};
}

async function runGeminiAgent(
  message: string,
  history: AgentHistoryItem[],
  apiKey: string,
  model: string
): Promise<AgentApiResponse> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents: GeminiContent[] = [
    ...history.slice(-8).map((item) => ({
      role: (item.role === 'assistant' ? 'model' : 'user') as 'user' | 'model',
      parts: [{ text: item.content }],
    })),
    {
      role: 'user',
      parts: [{ text: message }],
    },
  ];

  const toolCalls: ToolCallTrace[] = [];
  const uiActions: AgentUiAction[] = [];

  for (let step = 0; step < 4; step++) {
    const apiRes = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
        contents,
        tools: [{ functionDeclarations: GEMINI_FUNCTION_DECLARATIONS }],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 900,
        },
      }),
    });

    if (!apiRes.ok) {
      const errorText = await apiRes.text().catch(() => '');
      throw new Error(`Gemini API returned ${apiRes.status}: ${errorText.slice(0, 200)}`);
    }

    const data = (await apiRes.json()) as GeminiResponse;
    const candidateParts = data.candidates?.[0]?.content?.parts || [];
    if (candidateParts.length === 0) {
      throw new Error(data.error?.message || 'Gemini returned empty candidate parts.');
    }

    const functionCalls = candidateParts.filter((part) => Boolean(part.functionCall));
    if (functionCalls.length === 0) {
      const reply = candidateParts
        .map((p) => p.text || '')
        .join('')
        .trim();

      if (!reply) {
        throw new Error('Gemini returned empty text response.');
      }

      return {
        reply,
        toolCalls,
        uiActions,
        mode: 'gemini',
        model,
        suggestions: [
          'Show AI/ML & FastAPI projects',
          'Tell me about NexusGuard',
          'What did he build at MITAOE?',
          'Get contact info & resume',
        ],
      };
    }

    // Append model's tool call message
    contents.push({
      role: 'model',
      parts: candidateParts,
    });

    // Execute every MCP tool requested
    const responseParts: GeminiPart[] = [];
    for (const part of functionCalls) {
      const fc = part.functionCall!;
      const toolArgs = fc.args && typeof fc.args === 'object' ? fc.args : {};
      const start = Date.now();
      const { result, isError } = executeMcpTool(fc.name, toolArgs);
      const durationMs = Math.max(1, Date.now() - start);

      toolCalls.push({
        id: `gem_${Date.now()}_${toolCalls.length}`,
        name: fc.name,
        args: toolArgs,
        result,
        durationMs,
        isError,
      });

      if (fc.name === 'navigate_to_section' && !isError) {
        const sec = String(toolArgs.section || '');
        uiActions.push({
          type: 'navigate',
          target: sec,
          label: `Scroll to #${sec}`,
        });
      } else if (fc.name === 'open_resume' && !isError) {
        const resObj = result as { resumeUrl?: string };
        uiActions.push({
          type: 'open_resume',
          target: resObj.resumeUrl || '/Mod_Resume.pdf',
          label: 'Open Resume PDF',
        });
      }

      responseParts.push({
        functionResponse: {
          name: fc.name,
          response:
            result && typeof result === 'object' && !Array.isArray(result)
              ? (result as Record<string, unknown>)
              : { output: result },
        },
      });
    }

    contents.push({
      role: 'user',
      parts: responseParts,
    });
  }

  throw new Error('Exceeded maximum MCP tool-calling iterations.');
}

export default async function handler(req: VercelReq, res: VercelRes) {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const model = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';

  if (req.method === 'GET') {
    res.status(200).json({
      status: 'online',
      mode: apiKey ? 'gemini' : 'local',
      model: apiKey ? model : 'local-mcp-router',
      geminiConfigured: Boolean(apiKey),
      toolCount: MCP_TOOLS.length,
    });
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: `Method ${req.method} not allowed.` });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await readBody(req);
  } catch {
    res.status(400).json({ error: 'Invalid JSON request body.' });
    return;
  }

  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const history = Array.isArray(body.history)
    ? (body.history as AgentHistoryItem[]).filter(
        (h) => h && (h.role === 'user' || h.role === 'assistant') && typeof h.content === 'string'
      )
    : [];

  if (!message) {
    res.status(400).json({ error: 'Missing required field: message.' });
    return;
  }

  if (!apiKey) {
    const localResult = runLocalMcpAgent(message, history);
    res.status(200).json(localResult);
    return;
  }

  try {
    const geminiResult = await runGeminiAgent(message, history, apiKey, model);
    res.status(200).json(geminiResult);
  } catch (err) {
    const detail = err instanceof Error ? err.message : 'Unknown error';
    console.warn('[api/agent] Gemini call failed, falling back to local MCP agent:', detail);
    const localFallback = runLocalMcpAgent(message, history);
    res.status(200).json(localFallback);
  }
}
