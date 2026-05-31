"use client";
import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

// ─── Research Paper Node ───────────────────────────────────────────────────────
function PaperNode({
  position,
  title,
  citations,
  color,
  field,
}: {
  position: [number, number, number];
  title: string;
  citations: number;
  color: string;
  field: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const size = 0.08 + Math.min(citations / 500, 0.25);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = t * 0.2;
    meshRef.current.rotation.y = t * 0.3;
    // Gentle breathing
    const scale = 1 + Math.sin(t + position[0]) * 0.05;
    meshRef.current.scale.setScalar(scale);
  });

  return (
    <Float speed={1} floatIntensity={0.3} rotationIntensity={0.1}>
      <group position={position}>
        <mesh ref={meshRef}>
          <octahedronGeometry args={[size, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.6}
            roughness={0.3}
            metalness={0.7}
            flatShading
          />
        </mesh>
        {/* Glow */}
        <mesh>
          <sphereGeometry args={[size * 2, 8, 8]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.06}
            depthWrite={false}
          />
        </mesh>
        {/* Title (only visible when close) */}
        <Text
          position={[0, size + 0.15, 0]}
          fontSize={0.08}
          color="#e2e8f0"
          anchorX="center"
          anchorY="bottom"
          maxWidth={2}
        >
          {title.length > 30 ? title.slice(0, 30) + "..." : title}
        </Text>
        <Text
          position={[0, size + 0.05, 0]}
          fontSize={0.05}
          color="#64748b"
          anchorX="center"
          anchorY="bottom"
        >
          {`${citations} citations · ${field}`}
        </Text>
      </group>
    </Float>
  );
}

// ─── Citation Link ─────────────────────────────────────────────────────────────
function CitationLink({
  start,
  end,
  color,
}: {
  start: [number, number, number];
  end: [number, number, number];
  color: string;
}) {
  const lineObj = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...start),
      new THREE.Vector3(
        (start[0] + end[0]) / 2,
        (start[1] + end[1]) / 2 + 0.5,
        (start[2] + end[2]) / 2
      ),
      new THREE.Vector3(...end)
    );
    const pts = curve.getPoints(20);
    const geometry = new THREE.BufferGeometry().setFromPoints(pts);
    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.08,
    });
    return new THREE.Line(geometry, material);
  }, [start, end, color]);

  return <primitive object={lineObj} />;
}

// ─── Research Cluster (Nebula) ─────────────────────────────────────────────────
function ResearchCluster({
  position,
  name,
  color,
  size,
  trend,
}: {
  position: [number, number, number];
  name: string;
  color: string;
  size: number;
  trend: "rising" | "stable" | "declining";
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const pulse = trend === "rising" ? 1.1 + Math.sin(t * 0.5) * 0.15 : 1;
    meshRef.current.scale.setScalar(pulse);
    (meshRef.current.material as THREE.MeshBasicMaterial).opacity =
      0.04 + (trend === "rising" ? Math.sin(t) * 0.02 : 0);
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 16, 16]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.04}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <Text
        position={[0, size + 0.3, 0]}
        fontSize={0.14}
        color={color}
        anchorX="center"
        anchorY="bottom"
        maxWidth={3}
      >
        {name}
      </Text>
      {trend === "rising" && (
        <Text
          position={[0, size + 0.1, 0]}
          fontSize={0.08}
          color="#10b981"
          anchorX="center"
        >
          ↑ TRENDING
        </Text>
      )}
    </group>
  );
}

// ─── Main Research Universe World ──────────────────────────────────────────────
export function ResearchUniverse({
  mouse = { x: 0, y: 0 },
}: {
  mouse?: { x: number; y: number };
}) {
  const groupRef = useRef<THREE.Group>(null);

  const clusters = useMemo(
    () => [
      { position: [0, 0, 0] as [number, number, number], name: "Foundation Models", color: "#818cf8", size: 3, trend: "rising" as const },
      { position: [5, 1, 3] as [number, number, number], name: "Agentic AI", color: "#10b981", size: 2.5, trend: "rising" as const },
      { position: [-4, -1, 4] as [number, number, number], name: "Multimodal Learning", color: "#06b6d4", size: 2.2, trend: "rising" as const },
      { position: [3, -2, -4] as [number, number, number], name: "Reinforcement Learning", color: "#a78bfa", size: 2, trend: "stable" as const },
      { position: [-5, 2, -3] as [number, number, number], name: "Knowledge Graphs", color: "#f59e0b", size: 1.8, trend: "stable" as const },
      { position: [6, 0, -2] as [number, number, number], name: "Robotics", color: "#ec4899", size: 1.5, trend: "rising" as const },
      { position: [-3, -3, -5] as [number, number, number], name: "Quantum ML", color: "#ef4444", size: 1.3, trend: "stable" as const },
    ],
    []
  );

  const papers = useMemo(() => {
    const result: {
      position: [number, number, number];
      title: string;
      citations: number;
      color: string;
      field: string;
      cluster: number;
    }[] = [];

    const titles = [
      "Attention Is All You Need", "BERT: Pre-training of Deep Bidirectional Transformers",
      "GPT-4 Technical Report", "Constitutional AI: Harmlessness from AI Feedback",
      "Scaling Laws for Neural Language Models", "ReAct: Synergizing Reasoning and Acting",
      "Chain-of-Thought Prompting", "Retrieval-Augmented Generation for Knowledge-Intensive Tasks",
      "CLIP: Connecting Text and Images", "Diffusion Models Beat GANs on Image Synthesis",
      "LLaMA: Open and Efficient Foundation Language Models", "Toolformer: Language Models Can Teach Themselves to Use Tools",
      "Self-Instruct: Aligning Language Models with Self-Generated Instructions",
      "DPO: Direct Preference Optimization", "Mixture of Experts Meets Instruction Tuning",
    ];

    clusters.forEach((cluster, ci) => {
      const count = 6 + Math.floor(Math.random() * 8);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * cluster.size * 0.8;
        const y = (Math.random() - 0.5) * cluster.size * 0.6;

        result.push({
          position: [
            cluster.position[0] + Math.cos(angle) * dist,
            cluster.position[1] + y,
            cluster.position[2] + Math.sin(angle) * dist,
          ],
          title: titles[Math.floor(Math.random() * titles.length)],
          citations: Math.floor(Math.random() * 2000),
          color: cluster.color,
          field: cluster.name,
          cluster: ci,
        });
      }
    });

    return result;
  }, [clusters]);

  // Generate citation links between papers
  const citationLinks = useMemo(() => {
    const links: { start: [number, number, number]; end: [number, number, number]; color: string }[] = [];
    for (let i = 0; i < papers.length; i++) {
      const numLinks = Math.floor(Math.random() * 3);
      for (let j = 0; j < numLinks; j++) {
        const target = Math.floor(Math.random() * papers.length);
        if (target !== i) {
          links.push({
            start: papers[i].position,
            end: papers[target].position,
            color: papers[i].color,
          });
        }
      }
    }
    return links;
  }, [papers]);

  // Background field stars
  const bgStars = useMemo(() => {
    const positions = new Float32Array(5000 * 3);
    for (let i = 0; i < 5000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.01;
    groupRef.current.rotation.x = mouse.y * 0.05;
  });

  return (
    <group ref={groupRef}>
      {/* Background stars */}
      {(() => {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(bgStars, 3));
        return (
          <points geometry={geo}>
            <pointsMaterial
              size={0.03}
              color="#c7d2fe"
              transparent
              opacity={0.4}
              sizeAttenuation
              depthWrite={false}
            />
          </points>
        );
      })()}

      {/* Research clusters */}
      {clusters.map((cluster, i) => (
        <ResearchCluster key={i} {...cluster} />
      ))}

      {/* Papers */}
      {papers.slice(0, 50).map((paper, i) => (
        <PaperNode key={i} {...paper} />
      ))}

      {/* Citation links */}
      {citationLinks.slice(0, 80).map((link, i) => (
        <CitationLink key={i} {...link} />
      ))}

      {/* Lights */}
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 0, 0]} intensity={1.5} color="#818cf8" distance={30} />
      <pointLight position={[8, 5, 8]} intensity={0.4} color="#10b981" distance={25} />
      <pointLight position={[-8, -5, -8]} intensity={0.4} color="#06b6d4" distance={25} />
    </group>
  );
}
