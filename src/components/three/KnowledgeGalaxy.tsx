"use client";
import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

// ─── Star Component ────────────────────────────────────────────────────────────
function Star({
  position,
  color,
  size,
  brightness,
}: {
  position: [number, number, number];
  color: string;
  size: number;
  brightness: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const twinkle = Math.sin(t * 2 + position[0] * 10) * 0.3 + 0.7;
    (meshRef.current.material as THREE.MeshBasicMaterial).opacity =
      brightness * twinkle;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[size, 6, 6]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={brightness}
        depthWrite={false}
      />
    </mesh>
  );
}

// ─── Solar System (Project) Component ──────────────────────────────────────────
function SolarSystem({
  position,
  name,
  color,
  planetCount,
  radius,
}: {
  position: [number, number, number];
  name: string;
  color: string;
  planetCount: number;
  radius: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
  });

  const planets = useMemo(() => {
    return Array.from({ length: planetCount }, (_, i) => {
      const angle = (i / planetCount) * Math.PI * 2;
      const orbitRadius = 0.5 + i * 0.3;
      return {
        position: [
          Math.cos(angle) * orbitRadius,
          (Math.random() - 0.5) * 0.2,
          Math.sin(angle) * orbitRadius,
        ] as [number, number, number],
        size: 0.05 + Math.random() * 0.08,
        speed: 0.3 + Math.random() * 0.5,
      };
    });
  }, [planetCount]);

  return (
    <Float speed={0.5} floatIntensity={0.3}>
      <group ref={groupRef} position={position}>
        {/* Central star */}
        <mesh>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.5}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.35, 16, 16]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.1}
            depthWrite={false}
          />
        </mesh>

        {/* Orbital rings */}
        {planets.map((_, i) => (
          <mesh key={`ring-${i}`} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.5 + i * 0.3, 0.003, 4, 60]} />
            <meshBasicMaterial color={color} transparent opacity={0.1} />
          </mesh>
        ))}

        {/* Planets */}
        {planets.map((planet, i) => (
          <OrbitingPlanet
            key={i}
            orbitRadius={0.5 + i * 0.3}
            size={planet.size}
            speed={planet.speed}
            color={color}
          />
        ))}

        {/* Label */}
        <Text
          position={[0, 0.6, 0]}
          fontSize={0.15}
          color="#e2e8f0"
          anchorX="center"
          anchorY="bottom"
          maxWidth={2}
        >
          {name}
        </Text>
      </group>
    </Float>
  );
}

function OrbitingPlanet({
  orbitRadius,
  size,
  speed,
  color,
}: {
  orbitRadius: number;
  size: number;
  speed: number;
  color: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * speed;
    meshRef.current.position.x = Math.cos(t) * orbitRadius;
    meshRef.current.position.z = Math.sin(t) * orbitRadius;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[size, 8, 8]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.3}
        roughness={0.5}
      />
    </mesh>
  );
}

// ─── Constellation (Team) Component ────────────────────────────────────────────
function Constellation({
  stars,
  color,
  name,
}: {
  stars: [number, number, number][];
  color: string;
  name: string;
}) {
  const lineObj = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < stars.length; i++) {
      pts.push(new THREE.Vector3(...stars[i]));
      if (i < stars.length - 1) {
        pts.push(new THREE.Vector3(...stars[i + 1]));
      }
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(pts);
    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.2,
    });
    return new THREE.LineSegments(geometry, material);
  }, [stars, color]);

  const center = useMemo(() => {
    const c = stars.reduce(
      (acc, s) => [acc[0] + s[0], acc[1] + s[1], acc[2] + s[2]],
      [0, 0, 0]
    );
    return [c[0] / stars.length, c[1] / stars.length + 1, c[2] / stars.length] as [number, number, number];
  }, [stars]);

  return (
    <group>
      {/* Connection lines */}
      <primitive object={lineObj} />

      {/* Star points */}
      {stars.map((pos, i) => (
        <Star
          key={i}
          position={pos}
          color={color}
          size={0.06}
          brightness={0.7 + Math.random() * 0.3}
        />
      ))}

      {/* Name */}
      <Text
        position={center}
        fontSize={0.18}
        color={color}
        anchorX="center"
        anchorY="bottom"
        maxWidth={3}
      >
        {name}
      </Text>
    </group>
  );
}

// ─── Main Knowledge Galaxy World ───────────────────────────────────────────────
export function KnowledgeGalaxy({
  mouse = { x: 0, y: 0 },
}: {
  mouse?: { x: number; y: number };
}) {
  const groupRef = useRef<THREE.Group>(null);

  // Generate galaxy spiral arm stars
  const galaxyStars = useMemo(() => {
    const stars: { position: [number, number, number]; color: string; size: number; brightness: number }[] = [];
    const armCount = 4;
    const starColors = ["#c7d2fe", "#e0e7ff", "#818cf8", "#a5b4fc", "#ddd6fe", "#bfdbfe"];

    for (let i = 0; i < 3000; i++) {
      const arm = i % armCount;
      const armAngle = (arm / armCount) * Math.PI * 2;
      const distance = Math.pow(Math.random(), 0.6) * 15;
      const angle = armAngle + distance * 0.4 + (Math.random() - 0.5) * 0.5;
      const spread = distance * 0.15;

      stars.push({
        position: [
          Math.cos(angle) * distance + (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * spread * 0.3,
          Math.sin(angle) * distance + (Math.random() - 0.5) * spread,
        ],
        color: starColors[Math.floor(Math.random() * starColors.length)],
        size: 0.01 + Math.random() * 0.04,
        brightness: 0.3 + Math.random() * 0.7,
      });
    }
    return stars;
  }, []);

  // Generate solar systems (projects)
  const solarSystems = useMemo(
    () => [
      { position: [3, 0.5, 2] as [number, number, number], name: "Neural Arch", color: "#818cf8", planetCount: 4, radius: 1 },
      { position: [-4, -0.3, 3] as [number, number, number], name: "Data Pipeline", color: "#06b6d4", planetCount: 3, radius: 0.8 },
      { position: [2, 0.2, -4] as [number, number, number], name: "Agent Framework", color: "#10b981", planetCount: 5, radius: 1.2 },
      { position: [-3, 0.4, -3] as [number, number, number], name: "Knowledge Base", color: "#a78bfa", planetCount: 3, radius: 0.9 },
      { position: [5, -0.2, -1] as [number, number, number], name: "Research Lab", color: "#f59e0b", planetCount: 4, radius: 1.1 },
      { position: [-5, 0.1, -2] as [number, number, number], name: "Security Core", color: "#ef4444", planetCount: 2, radius: 0.7 },
    ],
    []
  );

  // Generate constellations (teams)
  const constellations = useMemo(
    () => [
      {
        name: "Engineering",
        color: "#818cf8",
        stars: [
          [6, 2, 5],
          [7, 2.5, 4],
          [8, 2, 3.5],
          [7.5, 1.5, 4.5],
          [6.5, 1.8, 5.5],
        ] as [number, number, number][],
      },
      {
        name: "Research",
        color: "#06b6d4",
        stars: [
          [-6, 3, 4],
          [-5, 3.5, 5],
          [-4, 3, 5.5],
          [-5.5, 2.5, 4.5],
        ] as [number, number, number][],
      },
      {
        name: "Design",
        color: "#ec4899",
        stars: [
          [4, -2, -6],
          [5, -1.5, -5],
          [5.5, -2.5, -5.5],
          [4.5, -2, -6.5],
        ] as [number, number, number][],
      },
    ],
    []
  );

  // Galaxy star points (instanced for performance)
  const starPositions = useMemo(() => {
    return new Float32Array(galaxyStars.flatMap((s) => s.position));
  }, [galaxyStars]);

  const starColorArray = useMemo(() => {
    const colors = new Float32Array(galaxyStars.length * 3);
    galaxyStars.forEach((s, i) => {
      const c = new THREE.Color(s.color);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    });
    return colors;
  }, [galaxyStars]);

  const starSizes = useMemo(() => {
    return new Float32Array(galaxyStars.map((s) => s.size * 20));
  }, [galaxyStars]);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.015;
    groupRef.current.rotation.x = mouse.y * 0.08;
  });

  return (
    <group ref={groupRef}>
      {/* Galaxy core glow */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial
          color="#c7d2fe"
          transparent
          opacity={0.3}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial
          color="#818cf8"
          transparent
          opacity={0.05}
          depthWrite={false}
        />
      </mesh>

      {/* Galaxy stars */}
      {(() => {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
        geo.setAttribute("color", new THREE.BufferAttribute(starColorArray, 3));
        geo.setAttribute("size", new THREE.BufferAttribute(starSizes, 1));
        return (
          <points geometry={geo}>
            <pointsMaterial
              size={0.08}
              vertexColors
              transparent
              opacity={0.8}
              sizeAttenuation
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </points>
        );
      })()}

      {/* Solar systems */}
      {solarSystems.map((sys, i) => (
        <SolarSystem key={i} {...sys} />
      ))}

      {/* Constellations */}
      {constellations.map((con, i) => (
        <Constellation key={i} {...con} />
      ))}

      {/* Lighting */}
      <ambientLight intensity={0.1} />
      <pointLight position={[0, 0, 0]} intensity={3} color="#c7d2fe" distance={40} />
      <pointLight position={[10, 5, 10]} intensity={0.3} color="#818cf8" distance={30} />
      <pointLight position={[-10, -5, -10]} intensity={0.3} color="#06b6d4" distance={30} />
    </group>
  );
}
