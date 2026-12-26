import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  FileText,
  Loader2,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { useMcpAgent } from './McpAgentContext';
import { McpMessageText } from './McpMessageText';

export function McpAgentDrawer() {
  const {
    isOpen,
    setIsOpen,
    toggleOpen,
    messages,
    isThinking,
    suggestions,
    sendMessage,
    clearChat,
    executeUiAction,
  } = useMcpAgent();

  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = window.setTimeout(() => inputRef.current?.focus(), 200);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, messages, isThinking]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, setIsOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isThinking) return;
    const text = input;
    setInput('');
    void sendMessage(text);
  };

  return (
    <>
      {/* Floating Launcher Button (Right Side) */}
      <motion.button
        type="button"
        onClick={toggleOpen}
        aria-label={isOpen ? 'Close Assistant' : 'Ask Assistant'}
        initial={{ opacity: 0, scale: 0.9, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.35 }}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="fixed right-4 bottom-24 md:right-6 md:bottom-6 z-[55] flex items-center gap-2 rounded-full glass-morphism bg-gray-950/85 border border-primary/45 px-4 py-2.5 text-white shadow-[0_8px_28px_rgba(61,200,255,0.2)] hover:border-primary/80 hover:bg-gray-900/95 transition-colors"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-primary">
          {isOpen ? <X size={15} /> : <Bot size={15} />}
        </span>
        <span className="text-xs sm:text-sm font-medium">
          {isOpen ? 'Close' : 'Ask AI'}
        </span>
      </motion.button>

      {/* Right-Side Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            role="dialog"
            aria-label="Mod Deore Portfolio Assistant"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[400px] md:right-4 md:top-4 md:bottom-20 md:rounded-2xl z-[60] flex flex-col border-l md:border border-white/15 bg-[#0c1017]/95 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.75)] overflow-hidden"
          >
            {/* Minimal Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/35 flex items-center justify-center text-primary shrink-0">
                  <Bot size={17} />
                </div>
                <h3 className="text-sm font-semibold text-white truncate">
                  Mod&apos;s Assistant
                </h3>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={clearChat}
                  title="Clear chat"
                  aria-label="Clear chat"
                  className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Trash2 size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close"
                  aria-label="Close"
                  className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Messages (Only Answers) */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 ${
                        isUser
                          ? 'bg-primary/20 border border-primary/35 text-white rounded-br-sm text-[13px]'
                          : 'bg-white/[0.045] border border-white/10 rounded-bl-sm'
                      }`}
                    >
                      {isUser ? (
                        <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                      ) : (
                        <>
                          <McpMessageText content={msg.content} />
                          {msg.uiActions && msg.uiActions.length > 0 && (
                            <div className="mt-2.5 flex flex-wrap gap-2">
                              {msg.uiActions.map((action, idx) => (
                                <button
                                  key={`${msg.id}_act_${idx}`}
                                  type="button"
                                  onClick={() => executeUiAction(action)}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 border border-primary/35 px-3 py-1 text-[11px] font-medium text-sky-200 hover:bg-primary/25 transition-colors"
                                >
                                  {action.type === 'open_resume' ? (
                                    <FileText size={12} />
                                  ) : (
                                    <ArrowUpRight size={12} />
                                  )}
                                  {action.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}

              {isThinking && (
                <div className="flex items-start">
                  <div className="rounded-2xl rounded-bl-sm bg-white/[0.045] border border-white/10 px-3.5 py-2.5 flex items-center gap-2 text-xs text-gray-300">
                    <Loader2 size={14} className="animate-spin text-primary" />
                    <span>Thinking…</span>
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Quick Suggestions */}
            {suggestions.length > 0 && (
              <div className="px-3 py-2 border-t border-white/5 bg-black/25 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {suggestions.slice(0, 4).map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={isThinking}
                    onClick={() => void sendMessage(prompt)}
                    className="shrink-0 rounded-full bg-white/[0.04] hover:bg-primary/15 border border-white/10 hover:border-primary/40 px-2.5 py-1 text-[11px] text-gray-300 hover:text-white transition-colors disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-white/10 bg-[#080b10]/90 flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 bg-white/[0.05] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 outline-none focus:border-primary/60 transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim() || isThinking}
                aria-label="Send message"
                className="h-10 w-10 rounded-xl bg-primary/20 border border-primary/40 text-primary flex items-center justify-center hover:bg-primary/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
