"use client";
import React from "react";
import { motion } from "framer-motion";

const memorySystems = [
  {
    name: "Semantic Memory",
    icon: "🧬",
    color: "#818cf8",
    tech: "Qdrant Vector DB",
    description: "High-dimensional vector space for similarity search and concept retrieval across all enterprise knowledge.",
    metric: "1.2B vectors",
    features: ["Cosine similarity search", "Real-time indexing", "Multi-modal embeddings"],
  },
  {
    name: "Knowledge Graph Memory",
    icon: "🕸️",
    color: "#10b981",
    tech: "Neo4j + GraphRAG",
    description: "Relationship-rich graph database enabling multi-hop reasoning and entity discovery across connected knowledge.",
    metric: "47M nodes",
    features: ["GraphRAG traversal", "Multi-hop reasoning", "Relationship discovery"],
  },
  {
    name: "Episodic Memory",
    icon: "📝",
    color: "#06b6d4",
    tech: "PostgreSQL + Timeline",
    description: "Chronological memory of conversations, decisions, user behaviors, and agent experiences for contextual recall.",
    metric: "892K episodes",
    features: ["Temporal queries", "Context windows", "Experience replay"],
  },
  {
    name: "Long-Term Memory",
    icon: "🧠",
    color: "#a78bfa",
    tech: "Self-Improving Architecture",
    description: "Continuously learning memory system that refines itself based on feedback, usage patterns, and new knowledge.",
    metric: "Always evolving",
    features: ["Self-improvement", "Pattern consolidation", "Adaptive pruning"],
  },
];

export function MemorySection() {
  return (
    <section id="memory" className="relative py-32 px-6">
      {/* Neural grid background */}
      <div className="absolute inset-0 neural-grid opacity-20" />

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
            className="inline-block px-4 py-1.5 rounded-full glass-depth-1 text-xs font-medium text-neural-bright tracking-wider uppercase mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            Memory Architecture
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Four Layers of </span>
            <span className="gradient-text-aurora">Intelligence Memory</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            A multi-layered memory architecture that gives LUXAR AI persistent, contextual,
            and self-improving intelligence — just like the human brain.
          </p>
        </motion.div>

        {/* Memory systems */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {memorySystems.map((mem, i) => (
            <motion.div
              key={mem.name}
              className="glass-depth-2 rounded-2xl p-7 group hover:scale-[1.01] transition-all duration-500"
              style={{
                boxShadow: `0 0 0 1px ${mem.color}15`,
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{
                boxShadow: `0 0 30px ${mem.color}20, 0 0 0 1px ${mem.color}30`,
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{mem.icon}</span>
                  <div>
                    <h3 className="font-semibold text-white">{mem.name}</h3>
                    <p className="text-xs font-mono" style={{ color: mem.color }}>
                      {mem.tech}
                    </p>
                  </div>
                </div>
                <span
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: `${mem.color}15`,
                    color: mem.color,
                  }}
                >
                  {mem.metric}
                </span>
              </div>

              <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                {mem.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {mem.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-2.5 py-1 rounded-md text-xs glass-depth-1 text-slate-300"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Memory flow diagram */}
        <motion.div
          className="mt-12 flex items-center justify-center gap-3 flex-wrap"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {memorySystems.map((mem, i) => (
            <React.Fragment key={mem.name}>
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: mem.color, boxShadow: `0 0 10px ${mem.color}60` }}
              />
              {i < memorySystems.length - 1 && (
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-neural-light/30 to-transparent" />
              )}
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
