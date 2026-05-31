"use client";
import React from "react";
import dynamic from "next/dynamic";
import { useMousePosition } from "@/lib/hooks/useMousePosition";

const SceneContainer = dynamic(
  () => import("@/components/three/SceneContainer").then((mod) => mod.SceneContainer),
  { ssr: false }
);
const IntelligenceCore = dynamic(
  () => import("@/components/three/IntelligenceCore").then((mod) => mod.IntelligenceCore),
  { ssr: false }
);

export default function IntelligenceCorePage() {
  const mouse = useMousePosition();

  return (
    <div className="relative w-full h-[calc(100vh-64px)]">
      {/* Full-screen 3D world */}
      <div className="absolute inset-0">
        <SceneContainer
          controls={true}
          bloom={true}
          cameraPosition={[0, 2, 12]}
          cameraFov={60}
        >
          <IntelligenceCore
            mouse={{ x: mouse.normalizedX, y: mouse.normalizedY }}
          />
        </SceneContainer>
      </div>

      {/* Overlay info panel */}
      <div className="absolute top-6 left-6 z-10 glass-depth-2 rounded-2xl p-5 max-w-xs">
        <h2 className="text-lg font-bold text-white mb-2">🧠 Intelligence Core</h2>
        <p className="text-xs text-slate-400 mb-4 leading-relaxed">
          The neural engine powering all AI operations. Explore knowledge nodes,
          observe neural pathways, and visualize real-time AI activity.
        </p>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Active Nodes</span>
            <span className="text-neural-bright font-mono">30</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Connections</span>
            <span className="text-neural-bright font-mono">~65</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Neural Pathways</span>
            <span className="text-neural-bright font-mono">Active</span>
          </div>
        </div>
      </div>

      {/* Controls hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 glass-depth-1 rounded-xl px-4 py-2 flex items-center gap-4 text-xs text-slate-500">
        <span>🖱️ Drag to rotate</span>
        <span>📏 Scroll to zoom</span>
        <span>🔍 Click nodes to inspect</span>
      </div>
    </div>
  );
}
