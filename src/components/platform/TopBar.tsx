"use client";
import React from "react";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { CommandPalette } from "./CommandPalette";

export function TopBar() {
  const { setCommandPaletteOpen } = useAppStore();

  return (
    <>
      <motion.header
        className="fixed top-0 right-0 left-[260px] z-30 h-16 glass-depth-2 border-b border-white/5 flex items-center justify-between px-6"
        initial={{ y: -64 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Search */}
        <button 
          onClick={() => setCommandPaletteOpen(true)}
          className="flex items-center gap-3 px-4 py-2 rounded-xl glass-depth-1 text-slate-500 hover:text-slate-300 hover:border-neural-light/20 transition-all group w-80"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <span className="text-sm">Search across intelligence...</span>
          <kbd className="ml-auto text-xs px-1.5 py-0.5 rounded bg-white/5 text-slate-600 font-mono">
            ⌘K
          </kbd>
        </button>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Status */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg glass-depth-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-slate-400">All systems operational</span>
          </div>

          {/* Notifications */}
          <button className="relative w-9 h-9 rounded-xl flex items-center justify-center hover:bg-white/5 transition-colors text-slate-400 hover:text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-neural-primary" />
          </button>

          {/* User */}
          <button className="w-9 h-9 rounded-xl bg-gradient-to-br from-neural-primary to-quantum-primary flex items-center justify-center text-white font-semibold text-sm hover:shadow-[0_0_15px_rgba(79,70,229,0.4)] transition-shadow">
            L
          </button>
        </div>
      </motion.header>
      
      <CommandPalette />
    </>
  );
}
