// ─── LUXAR AI Design Tokens ────────────────────────────────────────────────────
// Every color, spacing, and timing value used across the platform

export const COLORS = {
  // Core palette
  void: "#030014",
  abyss: "#070321",
  deep: "#0a0a2e",
  surface: "#0f0f3d",
  elevated: "#1a1a5c",

  // Neural blues
  neuralPrimary: "#4f46e5",
  neuralLight: "#818cf8",
  neuralBright: "#a5b4fc",
  neuralGlow: "#c7d2fe",

  // Quantum purples
  quantumPrimary: "#7c3aed",
  quantumLight: "#a78bfa",
  quantumBright: "#c4b5fd",

  // Plasma greens
  plasmaCore: "#10b981",
  plasmaLight: "#34d399",
  plasmaBright: "#6ee7b7",

  // Energy cyans
  energyCore: "#06b6d4",
  energyLight: "#22d3ee",
  energyBright: "#67e8f9",

  // Warning / Status
  warning: "#f59e0b",
  error: "#ef4444",
  success: "#10b981",
  info: "#3b82f6",

  // Text
  textPrimary: "#f8fafc",
  textSecondary: "#cbd5e1",
  textMuted: "#64748b",
  textDim: "#334155",

  // Glass
  glassBg: "rgba(15, 15, 61, 0.4)",
  glassBorder: "rgba(129, 140, 248, 0.15)",
  glassHover: "rgba(129, 140, 248, 0.25)",
} as const;

export const GRADIENTS = {
  neural: "linear-gradient(135deg, #4f46e5, #7c3aed, #06b6d4)",
  plasma: "linear-gradient(135deg, #10b981, #06b6d4, #4f46e5)",
  quantum: "linear-gradient(135deg, #7c3aed, #ec4899, #f59e0b)",
  cosmic: "linear-gradient(135deg, #030014, #0a0a2e, #1a1a5c)",
  aurora: "linear-gradient(135deg, #06b6d4, #10b981, #7c3aed, #ec4899)",
  fire: "linear-gradient(135deg, #f59e0b, #ef4444, #ec4899)",
} as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export const TIMING = {
  fast: 150,
  normal: 300,
  slow: 500,
  verySlow: 800,
  cinematic: 1200,
} as const;

export const EASING = {
  smooth: [0.25, 0.1, 0.25, 1] as const,
  bounce: [0.68, -0.55, 0.265, 1.55] as const,
  snap: [0.77, 0, 0.175, 1] as const,
  expo: [0.16, 1, 0.3, 1] as const,
} as const;

// ─── Agent Configuration ───────────────────────────────────────────────────────
export const AGENT_CONFIG = {
  ceo: { name: "Atlas", color: "#f59e0b", icon: "👑" },
  research: { name: "Nova", color: "#818cf8", icon: "🔬" },
  coding: { name: "Cipher", color: "#10b981", icon: "⚡" },
  security: { name: "Sentinel", color: "#ef4444", icon: "🛡️" },
  data: { name: "Quant", color: "#06b6d4", icon: "📊" },
  writer: { name: "Muse", color: "#ec4899", icon: "✍️" },
  critic: { name: "Oracle", color: "#a78bfa", icon: "🔍" },
  memory: { name: "Archive", color: "#34d399", icon: "🧠" },
  execution: { name: "Vector", color: "#f97316", icon: "🚀" },
} as const;

// ─── 3D Scene Configuration ────────────────────────────────────────────────────
export const SCENE_CONFIG = {
  intelligenceCore: {
    particleCount: 15000,
    nodeCount: 120,
    connectionCount: 200,
    rotationSpeed: 0.0003,
  },
  knowledgeGalaxy: {
    starCount: 25000,
    systemCount: 50,
    constellationCount: 12,
    spiralArms: 4,
  },
  researchUniverse: {
    paperCount: 500,
    clusterCount: 15,
    citationLinks: 800,
  },
  agentEcosystem: {
    agentCount: 9,
    interactionParticles: 5000,
    orbitalRadius: 8,
  },
} as const;

// ─── Navigation ────────────────────────────────────────────────────────────────
export const NAV_ITEMS = [
  { label: "Intelligence", href: "/platform", icon: "brain" },
  { label: "Research", href: "/platform/research", icon: "microscope" },
  { label: "Agents", href: "/platform/agents", icon: "bot" },
  { label: "Knowledge", href: "/platform/knowledge-galaxy", icon: "galaxy" },
  { label: "Memory", href: "/platform/memory", icon: "database" },
] as const;

export const LANDING_SECTIONS = [
  "hero",
  "research",
  "agents",
  "enterprise",
  "knowledge",
  "memory",
  "metrics",
  "cta",
] as const;
