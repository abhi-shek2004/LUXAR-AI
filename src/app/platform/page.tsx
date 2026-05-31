"use client";
import React from "react";
import { motion } from "framer-motion";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { StatusIndicator } from "@/components/ui/StatusIndicator";
import { AGENT_CONFIG } from "@/lib/constants";
import type { AgentRole } from "@/types";

const recentActivity = [
  { agent: "Nova", action: "Completed analysis of 847 papers on multi-agent systems", time: "2m ago", color: "#818cf8" },
  { agent: "Cipher", action: "Deployed GraphRAG pipeline v2.3 to staging", time: "5m ago", color: "#10b981" },
  { agent: "Atlas", action: "Updated Q3 strategic roadmap based on new market data", time: "12m ago", color: "#f59e0b" },
  { agent: "Sentinel", action: "Scanned 2,341 dependencies — 0 critical CVEs found", time: "18m ago", color: "#ef4444" },
  { agent: "Archive", action: "Indexed 15,234 new knowledge entries from Confluence", time: "25m ago", color: "#34d399" },
  { agent: "Quant", action: "Processed 2.1M records from data lake — anomalies detected", time: "31m ago", color: "#06b6d4" },
];

const quickStats = [
  { label: "Active Agents", value: "7/9", status: "active" as const },
  { label: "Tasks in Queue", value: "23", status: "processing" as const },
  { label: "Memory Usage", value: "67%", status: "active" as const },
  { label: "System Health", value: "99.9%", status: "active" as const },
];

export default function PlatformDashboard() {
  return (
    <div className="p-8">
      {/* Page header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-2">
          <span className="text-white">Command </span>
          <span className="gradient-text-neural">Center</span>
        </h1>
        <p className="text-slate-500">
          Real-time overview of your intelligence operating system
        </p>
      </motion.div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {quickStats.map((stat, i) => (
          <GlassPanel
            key={stat.label}
            depth={2}
            animated
            className="p-5"
            transition={{ delay: i * 0.08 }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-500 uppercase tracking-wider">
                {stat.label}
              </span>
              <StatusIndicator status={stat.status} size="sm" />
            </div>
            <span className="text-2xl font-bold text-white">{stat.value}</span>
          </GlassPanel>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agent Status */}
        <GlassPanel depth={2} animated className="p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-white mb-4">Agent Status</h2>
          <div className="grid grid-cols-3 gap-3">
            {(Object.keys(AGENT_CONFIG) as AgentRole[]).map((role) => {
              const config = AGENT_CONFIG[role];
              const isActive = !["writer"].includes(role);
              return (
                <div
                  key={role}
                  className="glass-depth-1 rounded-xl p-3 flex items-center gap-3 hover:bg-white/5 transition-all cursor-pointer"
                >
                  <span className="text-xl">{config.icon}</span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-white truncate">
                      {config.name}
                    </div>
                    <div className="text-xs text-slate-500 capitalize">
                      {role}
                    </div>
                  </div>
                  <StatusIndicator
                    status={isActive ? "active" : "idle"}
                    size="sm"
                  />
                </div>
              );
            })}
          </div>
        </GlassPanel>

        {/* Recent Activity */}
        <GlassPanel depth={2} animated className="p-6">
          <h2 className="text-lg font-semibold text-white mb-4">
            Recent Activity
          </h2>
          <div className="space-y-4">
            {recentActivity.map((activity, i) => (
              <motion.div
                key={i}
                className="flex gap-3"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <div
                  className="w-1 rounded-full flex-shrink-0"
                  style={{ background: activity.color }}
                />
                <div className="min-w-0">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    <span
                      className="font-medium"
                      style={{ color: activity.color }}
                    >
                      {activity.agent}
                    </span>{" "}
                    {activity.action}
                  </p>
                  <span className="text-xs text-slate-600">{activity.time}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassPanel>
      </div>

      {/* World shortcuts */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {[
          { title: "Intelligence Core", href: "/platform/intelligence-core", icon: "🧠", gradient: "from-neural-primary to-quantum-primary" },
          { title: "Knowledge Galaxy", href: "/platform/knowledge-galaxy", icon: "🌌", gradient: "from-energy-core to-plasma-core" },
          { title: "Research Universe", href: "/platform/research", icon: "🔬", gradient: "from-quantum-primary to-pink-500" },
          { title: "Agent Ecosystem", href: "/platform/agents", icon: "🤖", gradient: "from-plasma-core to-neural-primary" },
        ].map((world, i) => (
          <motion.a
            key={world.title}
            href={world.href}
            className={`glass-depth-1 rounded-2xl p-6 group hover:scale-[1.02] transition-all duration-300 relative overflow-hidden`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            whileHover={{ y: -2 }}
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${world.gradient} opacity-5 group-hover:opacity-10 transition-opacity`}
            />
            <span className="text-3xl mb-3 block">{world.icon}</span>
            <h3 className="text-sm font-semibold text-white">{world.title}</h3>
            <p className="text-xs text-slate-500 mt-1">Explore →</p>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
