"use client";
import React from "react";
import { motion } from "framer-motion";
import { MetricCard } from "@/components/ui/MetricCard";

const metrics = [
  { label: "Research Papers Analyzed", value: 284700, unit: "", change: 23, trend: "up" as const, delay: 0 },
  { label: "Knowledge Connections", value: 2100000, unit: "", change: 18, trend: "up" as const, delay: 100 },
  { label: "Active AI Agents", value: 9, unit: "", change: 0, trend: "stable" as const, delay: 200 },
  { label: "Avg Response Time", value: 47, unit: "ms", change: -12, trend: "down" as const, delay: 300 },
  { label: "Documents Indexed", value: 765000, unit: "", change: 31, trend: "up" as const, delay: 400 },
  { label: "Accuracy Score", value: 99, unit: "%", change: 2, trend: "up" as const, delay: 500 },
  { label: "Memory Entries", value: 1200000, unit: "", change: 45, trend: "up" as const, delay: 600 },
  { label: "Enterprise Integrations", value: 11, unit: "", change: 3, trend: "up" as const, delay: 700 },
];

export function MetricsSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Platform </span>
            <span className="gradient-text-neural">Intelligence</span>
          </h2>
          <p className="text-slate-400">Real-time performance metrics across the LUXAR AI ecosystem</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </div>
      </div>
    </section>
  );
}
