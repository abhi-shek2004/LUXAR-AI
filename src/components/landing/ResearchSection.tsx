"use client";
import React from "react";
import { motion } from "framer-motion";
import { GlassPanel } from "@/components/ui/GlassPanel";

const capabilities = [
  {
    icon: "📄",
    title: "Literature Review",
    description: "Automated analysis of thousands of papers across domains, identifying key findings and gaps.",
  },
  {
    icon: "🔗",
    title: "Citation Discovery",
    description: "Multi-hop citation graph traversal to uncover hidden connections between research areas.",
  },
  {
    icon: "📈",
    title: "Trend Analysis",
    description: "Real-time tracking of emerging research trends, breakthrough technologies, and paradigm shifts.",
  },
  {
    icon: "🔮",
    title: "Technology Forecasting",
    description: "AI-powered prediction of technology trajectories and innovation opportunities.",
  },
  {
    icon: "🎯",
    title: "Gap Detection",
    description: "Identification of unexplored research directions and untapped innovation potential.",
  },
  {
    icon: "📊",
    title: "Executive Briefings",
    description: "Auto-generated research reports, innovation maps, and strategic recommendations.",
  },
];

export function ResearchSection() {
  return (
    <section id="research" className="relative py-32 px-6">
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
            className="inline-block px-4 py-1.5 rounded-full glass-depth-1 text-xs font-medium text-energy-light tracking-wider uppercase mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            Deep Research Scientist
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">AI-Powered </span>
            <span className="gradient-text-plasma">Scientific Discovery</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            An autonomous research engine that performs literature reviews, discovers citations,
            analyzes trends, and generates actionable intelligence at superhuman speed.
          </p>
        </motion.div>

        {/* Capabilities grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, i) => (
            <GlassPanel
              key={cap.title}
              depth={2}
              animated
              className="p-6 group hover:glow-neural cursor-default transition-all duration-500"
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.01 }}
            >
              <span className="text-3xl mb-4 block">{cap.icon}</span>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:gradient-text-neural transition-all">
                {cap.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {cap.description}
              </p>
            </GlassPanel>
          ))}
        </div>

        {/* Research demo visualization */}
        <motion.div
          className="mt-16 glass-depth-2 rounded-2xl p-8 glow-neural"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-xs text-slate-500 ml-2 font-mono">
              luxar://research/deep-analysis
            </span>
          </div>
          <div className="space-y-3 font-mono text-sm">
            <TypewriterLine
              text='> Analyzing 2,847 papers on "Autonomous AI Agents"...'
              delay={0}
              color="text-energy-light"
            />
            <TypewriterLine
              text="  ✓ Literature review complete — 47 key findings identified"
              delay={0.8}
              color="text-plasma-light"
            />
            <TypewriterLine
              text="  ✓ Citation graph built — 12,394 connections mapped"
              delay={1.6}
              color="text-plasma-light"
            />
            <TypewriterLine
              text="  ✓ 3 emerging trends detected — ReAct, Tool-Use, Multi-Agent Systems"
              delay={2.4}
              color="text-plasma-light"
            />
            <TypewriterLine
              text="  ✓ Research gap identified — Long-horizon planning with memory"
              delay={3.2}
              color="text-warning"
            />
            <TypewriterLine
              text="  → Generating executive briefing and innovation map..."
              delay={4.0}
              color="text-neural-bright"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TypewriterLine({
  text,
  delay,
  color,
}: {
  text: string;
  delay: number;
  color: string;
}) {
  return (
    <motion.p
      className={`${color}`}
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay }}
    >
      {text}
    </motion.p>
  );
}
