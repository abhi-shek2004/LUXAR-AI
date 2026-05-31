"use client";
import React from "react";
import dynamic from "next/dynamic";
import { useMousePosition } from "@/lib/hooks/useMousePosition";

const SceneContainer = dynamic(
  () => import("@/components/three/SceneContainer").then((mod) => mod.SceneContainer),
  { ssr: false }
);
const AgentEcosystem = dynamic(
  () => import("@/components/three/AgentEcosystem").then((mod) => mod.AgentEcosystem),
  { ssr: false }
);

export default function AgentsPage() {
  const mouse = useMousePosition();

  return (
    <div className="relative w-full h-[calc(100vh-64px)]">
      <div className="absolute inset-0">
        <SceneContainer
          controls={true}
          bloom={true}
          cameraPosition={[0, 3, 14]}
          cameraFov={55}
        >
          <AgentEcosystem
            mouse={{ x: mouse.normalizedX, y: mouse.normalizedY }}
          />
        </SceneContainer>
      </div>

      <div className="absolute top-6 left-6 z-10 glass-depth-2 rounded-2xl p-5 max-w-xs">
        <h2 className="text-lg font-bold text-white mb-2">🤖 Agent Ecosystem</h2>
        <p className="text-xs text-slate-400 mb-4 leading-relaxed">
          Nine AI agents orbiting the central orchestrator. Each agent is a living digital entity
          with real-time status, confidence scores, and task management.
        </p>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Active Agents</span>
            <span className="text-plasma-light font-mono">7/9</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Total Tasks</span>
            <span className="text-plasma-light font-mono">45</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Avg. Confidence</span>
            <span className="text-plasma-light font-mono">91.4%</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 glass-depth-1 rounded-xl px-4 py-2 flex items-center gap-4 text-xs text-slate-500">
        <span>🖱️ Drag to rotate</span>
        <span>📏 Scroll to zoom</span>
        <span>🤖 Observe agent activity</span>
      </div>
    </div>
  );
}
