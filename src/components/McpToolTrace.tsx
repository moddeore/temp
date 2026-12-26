import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChevronDown, ChevronRight, Wrench, XCircle } from 'lucide-react';
import type { ToolCallTrace } from '../mcp/types';

export function McpToolTrace({ toolCalls }: { toolCalls: ToolCallTrace[] }) {
  const [expanded, setExpanded] = useState(false);

  if (!toolCalls || toolCalls.length === 0) return null;

  return (
    <div className="mt-2.5 rounded-lg border border-primary/20 bg-black/35 overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full px-3 py-1.5 flex items-center justify-between gap-2 text-[11px] font-mono text-sky-200/90 hover:bg-white/[0.04] transition-colors"
      >
        <span className="flex items-center gap-1.5 truncate">
          <Wrench size={12} className="text-primary shrink-0" />
          <span>
            {toolCalls.length} MCP tool call{toolCalls.length === 1 ? '' : 's'}
          </span>
          <span className="text-gray-400 truncate hidden sm:inline">
            ({toolCalls.map((t) => t.name).join(', ')})
          </span>
        </span>
        {expanded ? (
          <ChevronDown size={13} className="text-gray-400 shrink-0" />
        ) : (
          <ChevronRight size={13} className="text-gray-400 shrink-0" />
        )}
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/10 divide-y divide-white/5 overflow-hidden"
          >
            {toolCalls.map((call) => (
              <div key={call.id} className="p-2.5 space-y-1.5 text-[11px] font-mono">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-white font-medium truncate">
                    {call.isError ? (
                      <XCircle size={12} className="text-rose-400 shrink-0" />
                    ) : (
                      <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
                    )}
                    <span className="text-primary">{call.name}</span>
                    <span className="text-gray-400">
                      ({Object.keys(call.args || {}).length > 0 ? JSON.stringify(call.args) : ''})
                    </span>
                  </span>
                  <span className="text-[10px] text-gray-400 shrink-0">{call.durationMs}ms</span>
                </div>
                <pre className="max-h-36 overflow-auto rounded bg-black/50 p-2 text-[10px] text-gray-300 border border-white/5 leading-relaxed">
                  {JSON.stringify(call.result, null, 2)}
                </pre>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
