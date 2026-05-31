"use client";
import React from "react";
import { motion } from "framer-motion";

const integrations = [
  { name: "GitHub", icon: "🐙", color: "#f0f0f0", docs: "128K" },
  { name: "Gmail", icon: "📧", color: "#ea4335", docs: "45K" },
  { name: "Slack", icon: "💬", color: "#4a154b", docs: "92K" },
  { name: "Notion", icon: "📝", color: "#f7f7f7", docs: "67K" },
  { name: "Jira", icon: "🎯", color: "#0052cc", docs: "34K" },
  { name: "Confluence", icon: "📚", color: "#172b4d", docs: "89K" },
  { name: "Google Drive", icon: "📁", color: "#4285f4", docs: "156K" },
  { name: "Microsoft Teams", icon: "💜", color: "#6264a7", docs: "23K" },
  { name: "Discord", icon: "🎮", color: "#5865f2", docs: "18K" },
  { name: "Linear", icon: "◻️", color: "#5e6ad2", docs: "42K" },
  { name: "Dropbox", icon: "📦", color: "#0061ff", docs: "71K" },
];

export function EnterpriseSection() {
  return (
    <section id="enterprise" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="inline-block px-4 py-1.5 rounded-full glass-depth-1 text-xs font-medium text-plasma-light tracking-wider uppercase mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            Enterprise Intelligence Layer
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Connect </span>
            <span className="gradient-text-plasma">Everything</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Unified intelligence layer connecting all your enterprise tools.
            Every document, conversation, and decision — searchable, connected, and alive.
          </p>
        </motion.div>

        {/* Integration grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {integrations.map((int, i) => (
            <motion.div
              key={int.name}
              className="glass-depth-1 rounded-2xl p-5 flex flex-col items-center gap-3 group hover:glow-plasma cursor-default transition-all duration-500"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              whileHover={{ y: -4, scale: 1.05 }}
            >
              <span className="text-3xl">{int.icon}</span>
              <span className="text-sm text-white font-medium text-center">
                {int.name}
              </span>
              <span className="text-xs text-slate-500">
                {int.docs} docs
              </span>
            </motion.div>
          ))}
        </div>

        {/* Data flow visualization */}
        <motion.div
          className="mt-16 glass-depth-2 rounded-2xl p-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4">
            <div className="glass-depth-1 rounded-xl px-6 py-4">
              <div className="text-2xl font-bold text-white">765K</div>
              <div className="text-xs text-slate-400">Documents Indexed</div>
            </div>
            <div className="text-neural-light text-2xl hidden md:block">→</div>
            <div className="glass-depth-1 rounded-xl px-6 py-4">
              <div className="text-2xl font-bold gradient-text-neural">2.1M</div>
              <div className="text-xs text-slate-400">Knowledge Connections</div>
            </div>
            <div className="text-neural-light text-2xl hidden md:block">→</div>
            <div className="glass-depth-1 rounded-xl px-6 py-4">
              <div className="text-2xl font-bold gradient-text-plasma">47ms</div>
              <div className="text-xs text-slate-400">Avg. Query Time</div>
            </div>
            <div className="text-neural-light text-2xl hidden md:block">→</div>
            <div className="glass-depth-1 rounded-xl px-6 py-4">
              <div className="text-2xl font-bold gradient-text-quantum">99.7%</div>
              <div className="text-xs text-slate-400">Accuracy</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
