"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useChat } from "@ai-sdk/react";
import { useAppStore } from "@/lib/store";
import { X, Bot, User, Loader2 } from "lucide-react";

export function CommandPalette() {
  const { isCommandPaletteOpen, setCommandPaletteOpen, setThinking, updateAgent } = useAppStore();
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const processedToolCalls = useRef<Set<string>>(new Set());

  const [input, setInput] = useState("");

  const { messages, sendMessage, status } = useChat();

  const isLoading = status === 'submitted' || status === 'streaming';

  useEffect(() => {
    if (status === 'ready') {
      setThinking(false);
    }
  }, [status, setThinking]);

  // Watch for completed tool invocations to update UI state
  useEffect(() => {
    messages.forEach(m => {
      const toolInvocations = (m as any).toolInvocations || ((m as any).parts?.filter((p: any) => p.type === 'tool-invocation')?.map((p: any) => p.toolInvocation) || []);
      toolInvocations.forEach((tool: any) => {
        if (tool.toolName === 'delegateTaskToAgent') {
          const { id: agentId, task } = tool.args;
          
          if (tool.state === 'call' && !processedToolCalls.current.has(`${tool.toolCallId}-call`)) {
            processedToolCalls.current.add(`${tool.toolCallId}-call`);
            updateAgent(agentId, { status: 'processing', currentTask: task });
          } else if (tool.state === 'result' && !processedToolCalls.current.has(`${tool.toolCallId}-result`)) {
            processedToolCalls.current.add(`${tool.toolCallId}-result`);
            // Reset back to idle after completion
            updateAgent(agentId, { status: 'idle', currentTask: undefined });
          }
        }
      });
    });
  }, [messages, updateAgent]);

  // Sync loading state
  useEffect(() => {
    setThinking(isLoading);
  }, [isLoading, setThinking]);

  // Focus input on open
  useEffect(() => {
    if (isCommandPaletteOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isCommandPaletteOpen]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Global hotkey
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandPaletteOpen(!isCommandPaletteOpen);
      }
      if (e.key === "Escape" && isCommandPaletteOpen) {
        setCommandPaletteOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCommandPaletteOpen, setCommandPaletteOpen]);

  return (
    <AnimatePresence>
      {isCommandPaletteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCommandPaletteOpen(false);
          }}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="w-full max-w-2xl bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-neural-primary/20 flex items-center justify-center">
                  <Bot size={18} className="text-neural-light" />
                </div>
                <div>
                  <h3 className="text-white font-medium">LUXAR AI Orchestrator</h3>
                  <p className="text-slate-400 text-xs">Commanding 9-Agent Ecosystem</p>
                </div>
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4 text-slate-400 py-12">
                  <Bot size={48} className="text-neural-primary/50" />
                  <p className="max-w-md">
                    Initialize a task or command an agent. Try asking to "Have agent 1 start data analysis."
                  </p>
                </div>
              ) : (
                messages.map(m => (
                  <div key={m.id} className={`flex gap-4 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                    {m.role !== "user" && (
                      <div className="w-8 h-8 rounded-full bg-neural-primary/20 flex items-center justify-center shrink-0">
                        <Bot size={18} className="text-neural-light" />
                      </div>
                    )}
                    
                    <div className={`max-w-[80%] ${m.role === "user" ? "bg-white/10 text-white rounded-2xl rounded-tr-sm p-4" : "text-slate-300 rounded-2xl rounded-tl-sm"}`}>
                      {(m as any).content || ((m as any).parts?.filter((p: any) => p.type === 'text')?.map((p: any) => p.text).join('') || '')}
                      
                      {/* Render Tool Invocations Visually */}
                      {((m as any).toolInvocations || ((m as any).parts?.filter((p: any) => p.type === 'tool-invocation')?.map((p: any) => p.toolInvocation) || []))?.map((tool: any) => (
                        <div key={tool.toolCallId} className="mt-3 p-3 rounded-xl bg-black/40 border border-white/5 text-xs font-mono">
                          <span className="text-neural-light">Executing:</span> {tool.toolName}
                          <div className="text-slate-500 mt-1">
                            {JSON.stringify(tool.args, null, 2)}
                          </div>
                          {tool.state === 'call' && (
                            <div className="text-emerald-400 mt-2 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Task Delegated. Awaiting Sub-Agent...
                            </div>
                          )}
                          {tool.state === 'result' && (
                            <>
                              <div className="text-neural-primary mt-2 mb-2">✓ Agent Task Completed</div>
                              {tool.result && (
                                <div className="p-3 bg-white/5 rounded text-slate-300 font-sans text-sm mt-2 max-h-[300px] overflow-y-auto whitespace-pre-wrap">
                                  {typeof tool.result === 'object' ? (tool.result.result || JSON.stringify(tool.result, null, 2)) : String(tool.result)}
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      ))}
                    </div>

                    {m.role === "user" && (
                      <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
                        <User size={18} className="text-slate-400" />
                      </div>
                    )}
                  </div>
                ))
              )}
              {isLoading && (
                 <div className="flex gap-4 justify-start">
                   <div className="w-8 h-8 rounded-full bg-neural-primary/20 flex items-center justify-center shrink-0">
                     <Loader2 size={18} className="text-neural-light animate-spin" />
                   </div>
                 </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-black/40">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!input.trim()) return;
                  setThinking(true);
                  sendMessage({ role: 'user', content: input } as any);
                  setInput('');
                }}
                className="relative"
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask LUXAR AI or assign a task..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 pr-12 text-white placeholder-slate-500 focus:outline-none focus:border-neural-primary/50 focus:ring-1 focus:ring-neural-primary/50 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setCommandPaletteOpen(false)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-white transition-colors rounded-md hover:bg-white/10"
                >
                  <X size={20} />
                </button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
