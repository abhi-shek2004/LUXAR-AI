"use client";
import React, { useRef, useMemo, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";
import { ParticleField } from "./ParticleSystem";

// ─── Neural Node Component ─────────────────────────────────────────────────────
function NeuralNode({
  position,
  color,
  label,
  scale = 1,
  pulseSpeed = 1,
}: {
  position: [number, number, number];
  color: string;
  label: string;
  scale?: number;
  pulseSpeed?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current || !glowRef.current) return;
    const t = state.clock.elapsedTime;
    const pulse = Math.sin(t * pulseSpeed) * 0.15 + 1;
    meshRef.current.scale.setScalar(scale * pulse);
    glowRef.current.scale.setScalar(scale * pulse * 1.8);
    (glowRef.current.material as THREE.MeshBasicMaterial).opacity =
      0.15 + Math.sin(t * pulseSpeed * 2) * 0.08;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group position={position}>
        {/* Core sphere */}
        <mesh ref={meshRef}>
          <sphereGeometry args={[0.15 * scale, 16, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.8}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
        {/* Glow sphere */}
        <mesh ref={glowRef}>
          <sphereGeometry args={[0.25 * scale, 16, 16]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.15}
            depthWrite={false}
          />
        </mesh>
        {/* Label */}
        <Text
          position={[0, 0.35 * scale, 0]}
          fontSize={0.12}
          color="#c7d2fe"
          anchorX="center"
          anchorY="bottom"
          font="/fonts/inter-medium.woff"
          maxWidth={2}
        >
          {label}
        </Text>
      </group>
    </Float>
  );
}

// ─── Neural Connection Component ───────────────────────────────────────────────
function NeuralConnection({
  start,
  end,
  color = "#4f46e5",
  speed = 1,
}: {
  start: [number, number, number];
  end: [number, number, number];
  color?: string;
  speed?: number;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);

  const curve = useMemo(() => {
    const mid = new THREE.Vector3(
      (start[0] + end[0]) / 2 + (Math.random() - 0.5) * 2,
      (start[1] + end[1]) / 2 + (Math.random() - 0.5) * 2,
      (start[2] + end[2]) / 2 + (Math.random() - 0.5) * 2
    );
    return new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...start),
      mid,
      new THREE.Vector3(...end)
    );
  }, [start, end]);

  const lineObj = useMemo(() => {
    const pts = curve.getPoints(30);
    const geometry = new THREE.BufferGeometry().setFromPoints(pts);
    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.15,
    });
    return new THREE.Line(geometry, material);
  }, [curve, color]);

  useFrame((state) => {
    if (!pulseRef.current) return;
    const t = ((state.clock.elapsedTime * speed * 0.3) % 1);
    const point = curve.getPoint(t);
    pulseRef.current.position.copy(point);
  });

  return (
    <group>
      <primitive object={lineObj} />
      {/* Energy pulse traveling along the connection */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
}

// ─── Main Intelligence Core World ──────────────────────────────────────────────
export function IntelligenceCore({
  mouse = { x: 0, y: 0 },
}: {
  mouse?: { x: number; y: number };
}) {
  const groupRef = useRef<THREE.Group>(null);

  // Generate node positions
  const nodes = useMemo(() => {
    const result: {
      position: [number, number, number];
      color: string;
      label: string;
      scale: number;
      speed: number;
    }[] = [];

    const colors = ["#818cf8", "#a78bfa", "#06b6d4", "#10b981", "#f59e0b", "#ec4899"];
    const labels = [
      "Planning", "Reasoning", "Memory", "Learning", "Perception",
      "Language", "Vision", "Decision", "Creativity", "Analysis",
      "Strategy", "Synthesis", "Inference", "Knowledge", "Attention",
      "Encoding", "Retrieval", "Generation", "Evaluation", "Optimization",
      "Context", "Semantics", "Logic", "Intuition", "Adaptation",
      "Pattern", "Signal", "Network", "Cortex", "Synapse",
    ];

    for (let i = 0; i < 30; i++) {
      const theta = (i / 30) * Math.PI * 2;
      const layer = Math.floor(i / 10);
      const radius = 3 + layer * 2;
      const y = (Math.random() - 0.5) * 4;

      result.push({
        position: [
          Math.cos(theta) * radius + (Math.random() - 0.5),
          y,
          Math.sin(theta) * radius + (Math.random() - 0.5),
        ],
        color: colors[i % colors.length],
        label: labels[i],
        scale: 0.8 + Math.random() * 0.6,
        speed: 0.5 + Math.random() * 2,
      });
    }
    return result;
  }, []);

  // Generate connections between nodes
  const connections = useMemo(() => {
    const result: {
      start: [number, number, number];
      end: [number, number, number];
      color: string;
      speed: number;
    }[] = [];

    for (let i = 0; i < nodes.length; i++) {
      const numConnections = 1 + Math.floor(Math.random() * 3);
      for (let j = 0; j < numConnections; j++) {
        const target = Math.floor(Math.random() * nodes.length);
        if (target !== i) {
          result.push({
            start: nodes[i].position,
            end: nodes[target].position,
            color: nodes[i].color,
            speed: 0.5 + Math.random() * 2,
          });
        }
      }
    }
    return result;
  }, [nodes]);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.03;
    groupRef.current.rotation.x = mouse.y * 0.1;
    groupRef.current.rotation.z = mouse.x * 0.05;
  });

  return (
    <group ref={groupRef}>
      {/* Central core sphere */}
      <mesh>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial
          color="#4f46e5"
          emissive="#4f46e5"
          emissiveIntensity={1.2}
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={0.6}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial
          color="#4f46e5"
          transparent
          opacity={0.08}
          depthWrite={false}
        />
      </mesh>

      {/* Orbital rings */}
      {[3, 5, 7].map((radius, i) => (
        <mesh key={i} rotation={[Math.PI / 2 + i * 0.2, i * 0.3, 0]}>
          <torusGeometry args={[radius, 0.01, 8, 100]} />
          <meshBasicMaterial
            color="#818cf8"
            transparent
            opacity={0.1}
          />
        </mesh>
      ))}

      {/* Neural nodes */}
      {nodes.map((node, i) => (
        <NeuralNode
          key={i}
          position={node.position}
          color={node.color}
          label={node.label}
          scale={node.scale}
          pulseSpeed={node.speed}
        />
      ))}

      {/* Connections */}
      {connections.map((conn, i) => (
        <NeuralConnection
          key={i}
          start={conn.start}
          end={conn.end}
          color={conn.color}
          speed={conn.speed}
        />
      ))}

      {/* Background particles */}
      <ParticleField
        count={6000}
        radius={20}
        size={1.5}
        speed={0.2}
        mouse={mouse}
      />

      {/* Ambient lights */}
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#4f46e5" distance={30} />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#06b6d4" distance={20} />
      <pointLight position={[-5, -3, -5]} intensity={0.5} color="#a78bfa" distance={20} />
    </group>
  );
}
