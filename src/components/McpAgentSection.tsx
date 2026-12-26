import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Check,
  Copy,
  MessageSquare,
  Play,
  Plug,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { EXTERNAL_MCP_TOOLS, MCP_RESOURCES, executeMcpTool } from '../mcp/tools';
import { useMcpAgent } from './McpAgentContext';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';

type ClientTab = 'claude' | 'cursor' | 'curl';

const SAMPLE_ARGS: Record<string, Record<string, unknown>> = {
  get_profile: {},
  search_projects: { technology: 'FastAPI' },
  get_project_details: { projectId: 'alithea-ai' },
  get_skills: { domainId: 'ai-ml' },
  get_experience: {},
  get_achievements_and_events: { category: 'all' },
  get_certifications: {},
  get_contact_info: {},
};

const QUICK_PROMPTS = [
  "Summarize Mod's profile & CGPA",
  'What AI/ML & FastAPI projects has he built?',
  'Deep dive into NexusGuard',
  'What did he build during his MITAOE internship?',
  'List his certifications & awards',
  'Take me to Contact',
];

export function McpAgentSection() {
  const { serverStatus, sendMessage, setIsOpen } = useMcpAgent();
  const [selectedTool, setSelectedTool] = useState(EXTERNAL_MCP_TOOLS[0].name);
  const [toolOutput, setToolOutput] = useState<string>(() =>
    JSON.stringify(executeMcpTool('get_profile', {}).result, null, 2)
  );
  const [toolDuration, setToolDuration] = useState<number>(1);
  const [runningTool, setRunningTool] = useState(false);
  const [clientTab, setClientTab] = useState<ClientTab>('claude');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const endpointUrl = serverStatus.endpointUrl || '/api/mcp';

  const snippets: Record<ClientTab, { label: string; filename: string; code: string }> = {
    claude: {
      label: 'Claude Desktop',
      filename: 'claude_desktop_config.json',
      code: JSON.stringify(
        {
          mcpServers: {
            'mod-deore-portfolio': {
              command: 'npx',
              args: ['-y', 'mcp-remote', endpointUrl],
            },
          },
        },
        null,
        2
      ),
    },
    cursor: {
      label: 'Cursor / VS Code',
      filename: '.cursor/mcp.json',
      code: JSON.stringify(
        {
          mcpServers: {
            'mod-deore-portfolio': {
              url: endpointUrl,
            },
          },
        },
        null,
        2
      ),
    },
    curl: {
      label: 'cURL (JSON-RPC)',
      filename: 'terminal',
      code: `curl -X POST ${endpointUrl} \\\n  -H "Content-Type: application/json" \\\n  -d '${JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/call',
        params: {
          name: selectedTool,
          arguments: SAMPLE_ARGS[selectedTool] || {},
        },
      })}'`,
    },
  };

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleRunTool = async (toolName: string) => {
    setSelectedTool(toolName);
    setRunningTool(true);
    const args = SAMPLE_ARGS[toolName] || {};
    const start = performance.now();

    try {
      const res = await fetch('/api/mcp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: Date.now(),
          method: 'tools/call',
          params: { name: toolName, arguments: args },
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        throw new Error('Fallback to local tool execution');
      }
      const data = (await res.json()) as {
        result?: { content?: Array<{ text?: string }>; structuredContent?: unknown };
      };
      const pretty =
        data.result?.content?.[0]?.text ||
        JSON.stringify(data.result?.structuredContent ?? data, null, 2);
      setToolOutput(pretty);
      setToolDuration(Math.max(1, Math.round(performance.now() - start)));
    } catch {
      const local = executeMcpTool(toolName, args);
      setToolOutput(JSON.stringify(local.result, null, 2));
      setToolDuration(Math.max(1, Math.round(performance.now() - start)));
    } finally {
      setRunningTool(false);
    }
  };

  const activeToolDef =
    EXTERNAL_MCP_TOOLS.find((t) => t.name === selectedTool) || EXTERNAL_MCP_TOOLS[0];

  return (
    <section
      id="mcp-agent"
      className="section-padding bg-gradient-to-b from-background/95 to-background relative overflow-hidden"
    >
      <div className="absolute top-10 left-0 w-1/3 h-1/3 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-1/3 h-1/3 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionHeading title="MCP Portfolio Agent" subtitle="Model Context Protocol" />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center text-gray-300 max-w-2xl mx-auto -mt-6 mb-8 text-sm sm:text-base leading-relaxed"
        >
          Ask questions in the assistant panel on the right, inspect portfolio tools directly, or
          connect Claude Desktop, Cursor, or VS Code to{' '}
          <code className="font-mono text-xs text-sky-200 bg-white/10 px-1.5 py-0.5 rounded">/api/mcp</code>.
        </motion.p>

        <div className="flex justify-center -mt-4 mb-10">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-primary/20 border border-primary/45 px-5 py-2.5 text-sm font-medium text-white hover:bg-primary/30 transition-colors"
          >
            <MessageSquare size={15} className="text-primary" />
            Ask AI Assistant
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-7">
          {/* Left: Interactive Prompt Launcher + Tool Explorer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <TiltCard glowOnHover={false}>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="p-2 rounded-lg bg-primary/15 border border-primary/30 text-primary">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Try Asking the Agent</h3>
                  <p className="text-xs text-gray-400">
                    Click any prompt to open the assistant on the right side.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt, { openDrawer: true })}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] hover:bg-primary/15 border border-white/10 hover:border-primary/40 px-3.5 py-1.5 text-xs text-gray-200 hover:text-white transition-colors"
                  >
                    <Bot size={12} className="text-primary" />
                    {prompt}
                  </button>
                ))}
              </div>
            </TiltCard>

            <TiltCard glowOnHover={false}>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-violet-500/15 border border-violet-400/30 text-violet-300">
                    <Wrench size={16} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Live MCP Tool Explorer</h3>
                    <p className="text-xs text-gray-400">
                      Invoke real JSON-RPC tools against Mod&apos;s portfolio data.
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-gray-400">{toolDuration}ms</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {EXTERNAL_MCP_TOOLS.map((tool) => {
                  const isActive = tool.name === selectedTool;
                  return (
                    <button
                      key={tool.name}
                      type="button"
                      onClick={() => void handleRunTool(tool.name)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-mono border transition-colors ${
                        isActive
                          ? 'bg-primary/20 border-primary/50 text-white'
                          : 'bg-white/[0.03] border-white/10 text-gray-300 hover:border-primary/35 hover:text-white'
                      }`}
                    >
                      <Play size={10} className={isActive ? 'text-primary' : 'text-gray-400'} />
                      {tool.name}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-black/50 border border-white/10 overflow-hidden">
                <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 bg-white/[0.02] text-[11px] font-mono">
                  <span className="text-sky-200 truncate">
                    tools/call → <span className="text-white">{activeToolDef.name}</span>
                  </span>
                  <span className="text-gray-400 shrink-0 ml-2">
                    {runningTool ? 'Running…' : '200 OK'}
                  </span>
                </div>
                <p className="px-3.5 pt-2.5 text-[11px] text-gray-400 leading-relaxed">
                  {activeToolDef.description}
                </p>
                <pre className="p-3.5 max-h-64 overflow-auto text-[11px] font-mono text-gray-200 leading-relaxed">
                  {toolOutput}
                </pre>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right: Connect External Clients */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <TiltCard className="h-full" glowOnHover={false}>
              <div className="flex items-center gap-2.5 mb-5">
                <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                  <Plug size={16} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Connect External AI Clients</h3>
                  <p className="text-xs text-gray-400">
                    Streamable HTTP JSON-RPC 2.0 endpoint
                  </p>
                </div>
              </div>

              {/* Endpoint URL Box */}
              <div className="mb-5">
                <div className="text-[11px] uppercase tracking-wider text-gray-400 mb-1.5">
                  MCP Server URL
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-black/50 border border-white/10 px-3 py-2">
                  <Terminal size={14} className="text-primary shrink-0" />
                  <code className="text-xs font-mono text-sky-200 truncate flex-1">
                    {endpointUrl}
                  </code>
                  <button
                    type="button"
                    onClick={() => void handleCopy(endpointUrl, 'url')}
                    aria-label="Copy MCP endpoint URL"
                    className="p-1.5 rounded-md text-gray-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                  >
                    {copiedKey === 'url' ? (
                      <Check size={14} className="text-emerald-400" />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                </div>
              </div>

              {/* Client Tabs */}
              <div className="flex gap-1.5 p-1 rounded-lg bg-black/40 border border-white/10 mb-3">
                {(['claude', 'cursor', 'curl'] as ClientTab[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setClientTab(tab)}
                    className={`flex-1 rounded-md py-1.5 px-2 text-xs font-medium transition-colors ${
                      clientTab === tab
                        ? 'bg-primary/20 text-white border border-primary/40'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {snippets[tab].label}
                  </button>
                ))}
              </div>

              {/* Config Snippet */}
              <div className="rounded-xl bg-black/60 border border-white/10 overflow-hidden mb-5">
                <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 bg-white/[0.02]">
                  <span className="text-[11px] font-mono text-gray-400">
                    {snippets[clientTab].filename}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleCopy(snippets[clientTab].code, clientTab)}
                    className="inline-flex items-center gap-1 text-[11px] text-gray-300 hover:text-primary transition-colors"
                  >
                    {copiedKey === clientTab ? (
                      <>
                        <Check size={12} className="text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={12} /> Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3.5 overflow-x-auto text-[11px] font-mono text-sky-100/90 leading-relaxed">
                  {snippets[clientTab].code}
                </pre>
              </div>

              {/* Resources & Prompts Summary */}
              <div className="space-y-2.5 pt-3 border-t border-white/10">
                <div className="text-[11px] uppercase tracking-wider text-gray-400">
                  Exposed MCP Resources
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {MCP_RESOURCES.map((res) => (
                    <span
                      key={res.uri}
                      title={res.description}
                      className="rounded-full bg-white/[0.04] border border-white/10 px-2.5 py-1 text-[11px] font-mono text-gray-300"
                    >
                      {res.uri}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
