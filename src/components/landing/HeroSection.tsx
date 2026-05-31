"use client";
import React from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useMousePosition } from "@/lib/hooks/useMousePosition";

const SceneContainer = dynamic(
  () =>
    import("@/components/three/SceneContainer").then(
      (mod) => mod.SceneContainer
    ),
  { ssr: false }
);

const IntelligenceCore = dynamic(
  () =>
    import("@/components/three/IntelligenceCore").then(
      (mod) => mod.IntelligenceCore
    ),
  { ssr: false }
);

export function HeroSection() {
  const mouse = useMousePosition();

  return (
    <section
      id="hero"
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
    >
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <SceneContainer
          controls={false}
          bloom={true}
          cameraPosition={[0, 0, 15]}
          cameraFov={55}
        >
          <IntelligenceCore
            mouse={{ x: mouse.normalizedX, y: mouse.normalizedY }}
          />
        </SceneContainer>
      </div>

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-void/40 via-transparent to-void pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-void/30 via-transparent to-void/30 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-depth-1 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-medium text-neural-bright tracking-wider uppercase">
            The Future of Intelligence
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 leading-[0.95]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="gradient-text-aurora">Autonomous</span>
          <br />
          <span className="text-white">Enterprise</span>
          <br />
          <span className="gradient-text-neural">Intelligence</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl text-slate-300/80 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          The operating system for the future of intelligence. Deep research,
          agentic AI, knowledge graphs, and autonomous workflows — unified in a
          single cinematic platform.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <a
            href="/platform"
            className="group relative px-8 py-4 text-white font-semibold rounded-2xl bg-gradient-to-r from-neural-primary to-quantum-primary overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(79,70,229,0.5)] hover:scale-[1.03] active:scale-[0.98]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer bg-[length:200%_100%]" />
            <span className="relative">Launch Platform →</span>
          </a>
          <a
            href="#research"
            className="px-8 py-4 text-neural-bright font-medium rounded-2xl glass border border-neural-light/20 hover:border-neural-light/40 hover:bg-neural-primary/10 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            Explore Research
          </a>
        </motion.div>

        {/* Metrics bar */}
        <motion.div
          className="flex flex-wrap justify-center gap-8 mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          {[
            { value: "9", label: "AI Agents" },
            { value: "4", label: "Memory Systems" },
            { value: "11+", label: "Integrations" },
            { value: "∞", label: "Intelligence" },
          ].map((stat) => (
            <div key={stat.label} className="min-w-[80px]">
              <div className="text-2xl font-bold gradient-text-neural">
                {stat.value}
              </div>
              <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-neural-light/30 flex items-start justify-center p-1.5"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1.5 h-3 rounded-full bg-neural-light/60"
            animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
