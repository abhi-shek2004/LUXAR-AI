"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useChat } from "@ai-sdk/react";
import { Bot, X, MessageSquare, Send, Loader2, User } from "lucide-react";

export function AssistantChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status } = useChat({
    api: "/api/assistant",
  } as any);

  const isLoading = status === "submitted" || status === "streaming";

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="mb-4 w-[350px] sm:w-[400px] h-[500px] max-h-[80vh] flex flex-col bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-white/5">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-neural-primary/20 flex items-center justify-center relative z-10">
                    <Bot size={18} className="text-neural-light" />
                  </div>
                  <div className="absolute inset-0 bg-neural-primary/50 blur-md rounded-full animate-pulse" />
                </div>
                <div>
                  <h3 className="text-white font-medium text-sm">LUXAR Assistant</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <p className="text-slate-400 text-xs">Online</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white transition-colors rounded-md hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-3 text-slate-400">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-2">
                    <MessageSquare size={24} className="text-neural-primary/50" />
                  </div>
                  <p className="text-sm">Hi there! I'm the LUXAR Assistant.</p>
                  <p className="text-xs max-w-[200px]">How can I help you navigate the platform today?</p>
                </div>
              ) : (
                messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {m.role !== "user" && (
                      <div className="w-6 h-6 rounded-full bg-neural-primary/20 flex items-center justify-center shrink-0 mt-1">
                        <Bot size={12} className="text-neural-light" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                        m.role === "user"
                          ? "bg-neural-primary text-black rounded-tr-sm"
                          : "bg-white/10 text-white rounded-tl-sm border border-white/5"
                      }`}
                    >
                      {(m as any).content || ((m as any).parts?.filter((p: any) => p.type === 'text')?.map((p: any) => p.text).join('') || '')}
                    </div>
                    {m.role === "user" && (
                      <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center shrink-0 mt-1">
                        <User size={12} className="text-slate-400" />
                      </div>
                    )}
                  </div>
                ))
              )}
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="w-6 h-6 rounded-full bg-neural-primary/20 flex items-center justify-center shrink-0">
                    <Loader2 size={12} className="text-neural-light animate-spin" />
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-sm p-3">
                    <Loader2 size={14} className="text-slate-400 animate-spin" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-white/10 bg-black/60">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!input.trim()) return;
                  sendMessage({ role: "user", content: input } as any);
                  setInput("");
                }}
                className="relative flex items-center"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="w-full bg-white/5 border border-white/10 rounded-full pl-4 pr-12 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-neural-primary/50 focus:ring-1 focus:ring-neural-primary/50 transition-all"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-1.5 w-8 h-8 rounded-full bg-neural-primary text-black flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-neural-light transition-colors"
                >
                  <Send size={14} className="ml-0.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-black border border-neural-primary/30 flex items-center justify-center shadow-[0_0_20px_rgba(11,244,200,0.3)] relative group"
      >
        <div className="absolute inset-0 rounded-full bg-neural-primary/20 blur-md group-hover:bg-neural-primary/30 transition-colors" />
        <div className="relative z-10 text-neural-light">
          {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        </div>
      </motion.button>
    </div>
  );
}
