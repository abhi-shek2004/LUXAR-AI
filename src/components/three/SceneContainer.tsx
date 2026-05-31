"use client";
import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload } from "@react-three/drei";
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

interface SceneContainerProps {
  children: React.ReactNode;
  controls?: boolean;
  bloom?: boolean;
  className?: string;
  cameraPosition?: [number, number, number];
  cameraFov?: number;
  style?: React.CSSProperties;
}

function PostProcessingEffects({ bloom }: { bloom: boolean }) {
  if (!bloom) return null;
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={0.8}
        luminanceThreshold={0.2}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={new THREE.Vector2(0.0005, 0.0005)}
        radialModulation={false}
        modulationOffset={0}
      />
      <Vignette
        offset={0.3}
        darkness={0.7}
        blendFunction={BlendFunction.NORMAL}
      />
    </EffectComposer>
  );
}

export function SceneContainer({
  children,
  controls = true,
  bloom = true,
  className = "",
  cameraPosition = [0, 0, 12],
  cameraFov = 60,
  style,
}: SceneContainerProps) {
  return (
    <div className={`w-full h-full ${className}`} style={style}>
      <Canvas
        camera={{
          position: cameraPosition,
          fov: cameraFov,
          near: 0.1,
          far: 200,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        dpr={[1, 2]}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          {children}
          <PostProcessingEffects bloom={bloom} />
          {controls && (
            <OrbitControls
              enablePan={false}
              enableZoom={true}
              enableRotate={true}
              autoRotate={false}
              minDistance={3}
              maxDistance={30}
              dampingFactor={0.05}
              enableDamping
            />
          )}
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
