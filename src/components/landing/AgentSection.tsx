"use client";
import React from "react";
import { motion } from "framer-motion";
import { AGENT_CONFIG } from "@/lib/constants";
import { StatusIndicator } from "@/components/ui/StatusIndicator";
import type { AgentRole } from "@/types";

const agentShowcase: {
  role: AgentRole;
  status: "active" | "idle" | "processing";
  task: string;
  confidence: number;
}[] = [
  { role: "ceo", status: "active", task: "Strategic planning for Q3 roadmap", confidence: 95 },
  { role: "research", status: "processing", task: "Analyzing 847 papers on multi-agent systems", confidence: 88 },
  { role: "coding", status: "active", task: "Implementing GraphRAG pipeline v2.3", confidence: 92 },
  { role: "security", status: "active", task: "Scanning dependencies for CVEs", confidence: 97 },
  { role: "data", status: "processing", task: "Processing 2.1M records from data lake", confidence: 85 },
  { role: "writer", status: "idle", task: "Awaiting content generation request", confidence: 90 },
  { role: "critic", status: "active", task: "Validating research findings accuracy", confidence: 93 },
  { role: "memory", status: "active", task: "Indexing 15K new knowledge entries", confidence: 96 },
  { role: "execution", status: "processing", task: "Orchestrating deployment pipeline", confidence: 87 },
];

export function AgentSection() {
  return (
    <section id="agents" className="relative py-32 px-6">
      {/* Neural dots background */}
      <div className="absolute inset-0 neural-dots opacity-30" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="inline-block px-4 py-1.5 rounded-full glass-depth-1 text-xs font-medium text-quantum-light tracking-wider uppercase mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            Multi-Agent Collaboration
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">A Team of </span>
            <span className="gradient-text-quantum">AI Specialists</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Nine specialized AI agents collaborate through LangGraph orchestration,
            each bringing unique expertise to solve complex enterprise challenges.
          </p>
        </motion.div>

        {/* Agent grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agentShowcase.map((agent, i) => {
            const config = AGENT_CONFIG[agent.role];
            return (
              <motion.div
                key={agent.role}
                className="glass-depth-2 rounded-2xl p-5 group hover:glow-quantum cursor-default transition-all duration-500"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -3, scale: 1.01 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{config.icon}</span>
                    <div>
                      <h3
                        className="font-semibold text-white text-sm"
                        style={{ color: config.color }}
                      >
                        {config.name}
                      </h3>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">
                        {agent.role} agent
                      </p>
                    </div>
                  </div>
                  <StatusIndicator status={agent.status} size="sm" />
                </div>

                <p className="text-xs text-slate-400 mb-3 leading-relaxed">
                  {agent.task}
                </p>

                {/* Confidence bar */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: config.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${agent.confidence}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.06 + 0.3 }}
                    />
                  </div>
                  <span className="text-xs text-slate-500 font-mono tabular-nums">
                    {agent.confidence}%
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
