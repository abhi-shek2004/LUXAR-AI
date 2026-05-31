"use client";
import React from "react";
import dynamic from "next/dynamic";
import { useMousePosition } from "@/lib/hooks/useMousePosition";

const SceneContainer = dynamic(
  () => import("@/components/three/SceneContainer").then((mod) => mod.SceneContainer),
  { ssr: false }
);
const KnowledgeGalaxy = dynamic(
  () => import("@/components/three/KnowledgeGalaxy").then((mod) => mod.KnowledgeGalaxy),
  { ssr: false }
);

export default function KnowledgeGalaxyPage() {
  const mouse = useMousePosition();

  return (
    <div className="relative w-full h-[calc(100vh-64px)]">
      <div className="absolute inset-0">
        <SceneContainer
          controls={true}
          bloom={true}
          cameraPosition={[0, 5, 18]}
          cameraFov={55}
        >
          <KnowledgeGalaxy
            mouse={{ x: mouse.normalizedX, y: mouse.normalizedY }}
          />
        </SceneContainer>
      </div>

      <div className="absolute top-6 left-6 z-10 glass-depth-2 rounded-2xl p-5 max-w-xs">
        <h2 className="text-lg font-bold text-white mb-2">🌌 Knowledge Galaxy</h2>
        <p className="text-xs text-slate-400 mb-4 leading-relaxed">
          Enterprise knowledge visualized as a living galaxy. Documents are stars,
          projects are solar systems, and teams are constellations.
        </p>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Stars (Documents)</span>
            <span className="text-energy-light font-mono">3,000</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Solar Systems</span>
            <span className="text-energy-light font-mono">6</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Constellations</span>
            <span className="text-energy-light font-mono">3</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 glass-depth-1 rounded-xl px-4 py-2 flex items-center gap-4 text-xs text-slate-500">
        <span>🖱️ Drag to rotate</span>
        <span>📏 Scroll to zoom</span>
        <span>🌟 Explore solar systems</span>
      </div>
    </div>
  );
}
