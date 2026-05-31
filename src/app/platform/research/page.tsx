"use client";
import React from "react";
import dynamic from "next/dynamic";
import { useMousePosition } from "@/lib/hooks/useMousePosition";

const SceneContainer = dynamic(
  () => import("@/components/three/SceneContainer").then((mod) => mod.SceneContainer),
  { ssr: false }
);
const ResearchUniverse = dynamic(
  () => import("@/components/three/ResearchUniverse").then((mod) => mod.ResearchUniverse),
  { ssr: false }
);

export default function ResearchPage() {
  const mouse = useMousePosition();

  return (
    <div className="relative w-full h-[calc(100vh-64px)]">
      <div className="absolute inset-0">
        <SceneContainer
          controls={true}
          bloom={true}
          cameraPosition={[0, 3, 16]}
          cameraFov={55}
        >
          <ResearchUniverse
            mouse={{ x: mouse.normalizedX, y: mouse.normalizedY }}
          />
        </SceneContainer>
      </div>

      <div className="absolute top-6 left-6 z-10 glass-depth-2 rounded-2xl p-5 max-w-xs">
        <h2 className="text-lg font-bold text-white mb-2">🔬 Research Universe</h2>
        <p className="text-xs text-slate-400 mb-4 leading-relaxed">
          Scientific papers as floating intelligence objects. Discover citation networks,
          research clusters, trend emergence, and innovation opportunities.
        </p>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Research Clusters</span>
            <span className="text-quantum-light font-mono">7</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Papers Visualized</span>
            <span className="text-quantum-light font-mono">50+</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Trending</span>
            <span className="text-emerald-400 font-mono">Foundation Models, Agentic AI</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 glass-depth-1 rounded-xl px-4 py-2 flex items-center gap-4 text-xs text-slate-500">
        <span>🖱️ Drag to rotate</span>
        <span>📏 Scroll to zoom</span>
        <span>📄 Explore clusters</span>
      </div>
    </div>
  );
}
