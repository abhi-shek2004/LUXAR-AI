"use client";
import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleFieldProps {
  count?: number;
  size?: number;
  radius?: number;
  colors?: string[];
  speed?: number;
  mouse?: { x: number; y: number };
}

export function ParticleField({
  count = 8000,
  size = 2.0,
  radius = 15,
  colors = ["#818cf8", "#a78bfa", "#06b6d4", "#10b981", "#c7d2fe"],
  speed = 0.3,
  mouse = { x: 0, y: 0 },
}: ParticleFieldProps) {
  const meshRef = useRef<THREE.Points>(null);
  const mouseRef = useRef(new THREE.Vector3());

  const { positions, colorArray, scales, speeds, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colorArray = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);

    const colorObjects = colors.map((c) => new THREE.Color(c));

    for (let i = 0; i < count; i++) {
      // Spherical distribution with density falloff
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = Math.pow(Math.random(), 0.5) * radius;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const color = colorObjects[Math.floor(Math.random() * colorObjects.length)];
      colorArray[i * 3] = color.r;
      colorArray[i * 3 + 1] = color.g;
      colorArray[i * 3 + 2] = color.b;

      scales[i] = Math.random() * 0.8 + 0.2;
      speeds[i] = (Math.random() * 0.5 + 0.5) * speed;
      phases[i] = Math.random() * Math.PI * 2;
    }

    return { positions, colorArray, scales, speeds, phases };
  }, [count, radius, colors, speed]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime;

    mouseRef.current.lerp(
      new THREE.Vector3(mouse.x * 2, mouse.y * 2, 0),
      0.05
    );

    meshRef.current.rotation.y = time * 0.02;
    meshRef.current.rotation.x = Math.sin(time * 0.01) * 0.1;

    const posAttr = meshRef.current.geometry.attributes
      .position as THREE.BufferAttribute;
    const posArray = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const phase = phases[i];
      const spd = speeds[i];

      // Subtle orbital drift
      posArray[i3] += Math.sin(time * spd + phase) * 0.001;
      posArray[i3 + 1] += Math.cos(time * spd * 0.7 + phase) * 0.001;
      posArray[i3 + 2] += Math.sin(time * spd * 0.5 + phase) * 0.001;
    }

    posAttr.needsUpdate = true;
  });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colorArray, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    return geo;
  }, [positions, colorArray, scales]);

  return (
    <points ref={meshRef} geometry={geometry}>
      <pointsMaterial
        size={size}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
