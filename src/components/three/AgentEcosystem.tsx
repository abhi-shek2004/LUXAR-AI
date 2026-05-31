"use client";
import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { AGENT_CONFIG } from "@/lib/constants";
import type { AgentRole, AgentStatus } from "@/types";
import { useAppStore } from "@/lib/store";

// ─── Agent Entity Component ───────────────────────────────────────────────────
function AgentEntity({
  role,
  position,
  orbitRadius,
  orbitSpeed,
  status,
  confidence,
  activeTasks,
}: {
  role: AgentRole;
  position: [number, number, number];
  orbitRadius: number;
  orbitSpeed: number;
  status: AgentStatus;
  confidence: number;
  activeTasks: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const config = AGENT_CONFIG[role];
  const phaseOffset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (!groupRef.current || !coreRef.current || !ringRef.current) return;
    const t = state.clock.elapsedTime;

    // Orbital movement
    const angle = t * orbitSpeed + phaseOffset;
    groupRef.current.position.x = Math.cos(angle) * orbitRadius;
    groupRef.current.position.z = Math.sin(angle) * orbitRadius;
    groupRef.current.position.y = Math.sin(t * 0.5 + phaseOffset) * 0.5;

    // Core rotation and pulse
    coreRef.current.rotation.y = t * 0.5;
    coreRef.current.rotation.x = t * 0.3;

    const pulse =
      status === "active"
        ? 1 + Math.sin(t * 3) * 0.08
        : status === "processing"
        ? 1 + Math.sin(t * 5) * 0.12
        : 1;
    coreRef.current.scale.setScalar(pulse);

    // Ring rotation
    ringRef.current.rotation.x = t * 0.8;
    ringRef.current.rotation.z = t * 0.5;
  });

  const statusColor =
    status === "active"
      ? "#10b981"
      : status === "processing"
      ? "#3b82f6"
      : "#f59e0b";

  return (
    <group ref={groupRef} position={position}>
      {/* Agent core */}
      <mesh ref={coreRef}>
        <dodecahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial
          color={config.color}
          emissive={config.color}
          emissiveIntensity={status === "active" ? 0.8 : 0.4}
          roughness={0.2}
          metalness={0.8}
          flatShading
        />
      </mesh>

      {/* Outer glow */}
      <mesh>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshBasicMaterial
          color={config.color}
          transparent
          opacity={0.08}
          depthWrite={false}
        />
      </mesh>

      {/* Orbital ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[0.45, 0.01, 8, 40]} />
        <meshBasicMaterial
          color={statusColor}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Status indicator */}
      <mesh position={[0.35, 0.35, 0]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color={statusColor} />
      </mesh>

      {/* Agent name */}
      <Text
        position={[0, 0.7, 0]}
        fontSize={0.12}
        color="#f8fafc"
        anchorX="center"
        anchorY="bottom"
        font="/fonts/inter-medium.woff"
      >
        {config.icon} {config.name}
      </Text>

      {/* Role label */}
      <Text
        position={[0, 0.55, 0]}
        fontSize={0.07}
        color="#94a3b8"
        anchorX="center"
        anchorY="bottom"
      >
        {role.toUpperCase()} AGENT
      </Text>

      {/* Stats */}
      <Text
        position={[0, -0.5, 0]}
        fontSize={0.06}
        color="#64748b"
        anchorX="center"
        anchorY="top"
      >
        {`Confidence: ${Math.round(confidence * 100)}% | Tasks: ${activeTasks}`}
      </Text>

      {/* Confidence bar visualization */}
      <group position={[-0.3, -0.42, 0]}>
        <mesh>
          <boxGeometry args={[0.6, 0.02, 0.01]} />
          <meshBasicMaterial color="#1e293b" />
        </mesh>
        <mesh position={[(confidence * 0.6 - 0.6) / 2, 0, 0.005]}>
          <boxGeometry args={[confidence * 0.6, 0.02, 0.01]} />
          <meshBasicMaterial color={config.color} />
        </mesh>
      </group>
    </group>
  );
}

// ─── Interaction Beam ──────────────────────────────────────────────────────────
function InteractionBeam({
  startRef,
  endRef,
  color,
}: {
  startRef: THREE.Vector3;
  endRef: THREE.Vector3;
  color: string;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);

  const lineObj = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints([startRef, endRef]);
    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.1,
    });
    return new THREE.Line(geometry, material);
  }, [startRef, endRef, color]);

  useFrame((state) => {
    if (!pulseRef.current) return;
    const t = (state.clock.elapsedTime * 0.5) % 1;
    const pos = new THREE.Vector3().lerpVectors(startRef, endRef, t);
    pulseRef.current.position.copy(pos);
  });

  return (
    <group>
      <primitive object={lineObj} />
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.03, 6, 6]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

// ─── Main Agent Ecosystem World ────────────────────────────────────────────────
export function AgentEcosystem({
  mouse = { x: 0, y: 0 },
}: {
  mouse?: { x: number; y: number };
}) {
  const groupRef = useRef<THREE.Group>(null);

  const { agents: storeAgents } = useAppStore();

  const agents = useMemo(
    () => [
      { ...storeAgents.find(a => a.role === 'ceo')!, orbitRadius: 2, orbitSpeed: 0.15 },
      { ...storeAgents.find(a => a.role === 'research')!, orbitRadius: 3.5, orbitSpeed: 0.2 },
      { ...storeAgents.find(a => a.role === 'coding')!, orbitRadius: 4, orbitSpeed: 0.25 },
      { ...storeAgents.find(a => a.role === 'security')!, orbitRadius: 3, orbitSpeed: 0.18 },
      { ...storeAgents.find(a => a.role === 'data')!, orbitRadius: 4.5, orbitSpeed: 0.22 },
      { ...storeAgents.find(a => a.role === 'writer')!, orbitRadius: 3.8, orbitSpeed: 0.17 },
      { ...storeAgents.find(a => a.role === 'critic')!, orbitRadius: 5, orbitSpeed: 0.12 },
      { ...storeAgents.find(a => a.role === 'memory')!, orbitRadius: 2.5, orbitSpeed: 0.3 },
      { ...storeAgents.find(a => a.role === 'execution')!, orbitRadius: 4.2, orbitSpeed: 0.2 },
    ],
    [storeAgents]
  );

  // Background particles
  const bgParticles = useMemo(() => {
    const count = 3000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;

      const color = new THREE.Color(
        ["#818cf8", "#06b6d4", "#10b981", "#a78bfa"][
          Math.floor(Math.random() * 4)
        ]
      );
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    groupRef.current.rotation.x = mouse.y * 0.08;
  });

  return (
    <group ref={groupRef}>
      {/* Central orchestration hub */}
      <Float speed={2} floatIntensity={0.3}>
        <mesh>
          <icosahedronGeometry args={[0.5, 2]} />
          <meshStandardMaterial
            color="#4f46e5"
            emissive="#4f46e5"
            emissiveIntensity={1}
            roughness={0.1}
            metalness={0.9}
            wireframe
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.4, 32, 32]} />
          <meshStandardMaterial
            color="#4f46e5"
            emissive="#4f46e5"
            emissiveIntensity={0.8}
            roughness={0.2}
            metalness={0.9}
            transparent
            opacity={0.6}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshBasicMaterial
            color="#4f46e5"
            transparent
            opacity={0.05}
            depthWrite={false}
          />
        </mesh>
        <Text
          position={[0, 0.9, 0]}
          fontSize={0.14}
          color="#c7d2fe"
          anchorX="center"
        >
          ORCHESTRATOR
        </Text>
      </Float>

      {/* Orbital rings */}
      {[2, 3, 3.5, 4, 4.5, 5].map((r, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[r, 0.005, 4, 80]} />
          <meshBasicMaterial color="#818cf8" transparent opacity={0.06} />
        </mesh>
      ))}

      {/* Agent entities */}
      {agents.map((agent, i) => (
        <AgentEntity
          key={i}
          role={agent.role}
          position={[agent.orbitRadius, 0, 0]}
          orbitRadius={agent.orbitRadius}
          orbitSpeed={agent.orbitSpeed}
          status={agent.status}
          confidence={agent.confidence}
          activeTasks={agent.currentTask ? 1 : 0}
        />
      ))}

      {/* Background particles */}
      {/* Background particles */}
      {(() => {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(bgParticles.positions, 3));
        geo.setAttribute("color", new THREE.BufferAttribute(bgParticles.colors, 3));
        return (
          <points geometry={geo}>
            <pointsMaterial
              size={0.04}
              vertexColors
              transparent
              opacity={0.3}
              sizeAttenuation
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </points>
        );
      })()}

      {/* Lighting */}
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#4f46e5" distance={30} />
      <pointLight position={[6, 3, 6]} intensity={0.4} color="#06b6d4" distance={20} />
      <pointLight position={[-6, -3, -6]} intensity={0.4} color="#10b981" distance={20} />
    </group>
  );
}
