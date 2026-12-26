import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { runLocalMcpAgent } from '../mcp/localAgent';
import type {
  AgentApiResponse,
  AgentChatMessage,
  AgentMode,
  AgentUiAction,
} from '../mcp/types';

interface McpServerStatus {
  online: boolean;
  checked: boolean;
  mode: AgentMode;
  model: string;
  endpointUrl: string;
}

interface McpAgentContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  toggleOpen: () => void;
  messages: AgentChatMessage[];
  isThinking: boolean;
  suggestions: string[];
  activeMode: AgentMode;
  activeModel: string;
  totalToolCalls: number;
  serverStatus: McpServerStatus;
  sendMessage: (text: string, options?: { openDrawer?: boolean }) => Promise<void>;
  clearChat: () => void;
  executeUiAction: (action: AgentUiAction) => void;
}

const INITIAL_SUGGESTIONS = [
  "Summarize Mod's profile & education",
  'Show AI/ML & FastAPI projects',
  'Tell me about ALITHEA.AI',
  'What did he build at MITAOE?',
  'Take me to Projects',
  'Get contact info & resume',
];

function createWelcomeMessage(): AgentChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    timestamp: new Date().toISOString(),
    content:
      "Hi! Ask me anything about Mod Deore's **projects**, **skills**, **experience**, **hackathons**, **certifications**, or **contact info**.",
  };
}

const McpAgentContext = createContext<McpAgentContextValue | null>(null);

export function McpAgentProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<AgentChatMessage[]>(() => [createWelcomeMessage()]);
  const [isThinking, setIsThinking] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [activeMode, setActiveMode] = useState<AgentMode>('local');
  const [activeModel, setActiveModel] = useState<string>('local-mcp-router');
  const [serverStatus, setServerStatus] = useState<McpServerStatus>(() => ({
    online: false,
    checked: false,
    mode: 'local',
    model: 'local-mcp-router',
    endpointUrl:
      typeof window !== 'undefined' ? `${window.location.origin}/api/mcp` : '/api/mcp',
  }));

  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  useEffect(() => {
    let cancelled = false;
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const endpointUrl = origin ? `${origin}/api/mcp` : '/api/mcp';

    async function probe() {
      try {
        const [mcpRes, agentRes] = await Promise.all([
          fetch('/api/mcp', { method: 'GET' }),
          fetch('/api/agent', { method: 'GET' }),
        ]);
        if (cancelled) return;

        let mode: AgentMode = 'local';
        let model = 'local-mcp-router';
        if (agentRes.ok) {
          const agentJson = (await agentRes.json()) as {
            mode?: AgentMode;
            model?: string;
          };
          if (agentJson.mode === 'gemini') mode = 'gemini';
          if (agentJson.model) model = agentJson.model;
        }

        setActiveMode(mode);
        setActiveModel(model);
        setServerStatus({
          online: mcpRes.ok,
          checked: true,
          mode,
          model,
          endpointUrl,
        });
      } catch {
        if (cancelled) return;
        setServerStatus({
          online: false,
          checked: true,
          mode: 'local',
          model: 'local-mcp-router',
          endpointUrl,
        });
      }
    }

    probe();
    return () => {
      cancelled = true;
    };
  }, []);

  const executeUiAction = useCallback((action: AgentUiAction) => {
    if (action.type === 'navigate') {
      const targetEl = document.getElementById(action.target);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (action.type === 'open_resume') {
      window.open(action.target, '_blank', 'noopener,noreferrer');
    }
  }, []);

  const sendMessage = useCallback(
    async (rawText: string, options?: { openDrawer?: boolean }) => {
      const text = rawText.trim();
      if (!text || isThinking) return;

      if (options?.openDrawer) {
        setIsOpen(true);
      }

      const userMsg: AgentChatMessage = {
        id: `user_${Date.now()}`,
        role: 'user',
        content: text,
        timestamp: new Date().toISOString(),
      };

      const historyPayload = messagesRef.current
        .filter((m) => m.id !== 'welcome')
        .slice(-8)
        .map((m) => ({ role: m.role, content: m.content }));

      setMessages((prev) => [...prev, userMsg]);
      setIsThinking(true);

      let result: AgentApiResponse;
      try {
        const res = await fetch('/api/agent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text, history: historyPayload }),
        });

        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) {
          throw new Error('Agent API unavailable');
        }
        result = (await res.json()) as AgentApiResponse;
      } catch {
        // Pure client-side fallback for static previews or offline environments
        await new Promise((resolve) => window.setTimeout(resolve, 260));
        result = runLocalMcpAgent(text, historyPayload);
      }

      const assistantMsg: AgentChatMessage = {
        id: `assistant_${Date.now()}`,
        role: 'assistant',
        content: result.reply,
        timestamp: new Date().toISOString(),
        toolCalls: result.toolCalls || [],
        uiActions: result.uiActions || [],
        mode: result.mode || 'local',
      };

      setActiveMode(result.mode || 'local');
      if (result.model) setActiveModel(result.model);
      if (Array.isArray(result.suggestions) && result.suggestions.length > 0) {
        setSuggestions(result.suggestions);
      }

      setMessages((prev) => [...prev, assistantMsg]);
      setIsThinking(false);

      // Automatically trigger smooth scroll navigation actions
      const navAction = (result.uiActions || []).find((a) => a.type === 'navigate');
      if (navAction) {
        window.setTimeout(() => {
          executeUiAction(navAction);
        }, 250);
      }
    },
    [executeUiAction, isThinking]
  );

  const clearChat = useCallback(() => {
    setMessages([createWelcomeMessage()]);
    setSuggestions(INITIAL_SUGGESTIONS);
  }, []);

  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const totalToolCalls = messages.reduce(
    (sum, msg) => sum + (msg.toolCalls?.length || 0),
    0
  );

  return (
    <McpAgentContext.Provider
      value={{
        isOpen,
        setIsOpen,
        toggleOpen,
        messages,
        isThinking,
        suggestions,
        activeMode,
        activeModel,
        totalToolCalls,
        serverStatus,
        sendMessage,
        clearChat,
        executeUiAction,
      }}
    >
      {children}
    </McpAgentContext.Provider>
  );
}

export function useMcpAgent() {
  const ctx = useContext(McpAgentContext);
  if (!ctx) {
    throw new Error('useMcpAgent must be used within McpAgentProvider');
  }
  return ctx;
}
