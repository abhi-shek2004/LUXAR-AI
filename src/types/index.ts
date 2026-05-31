// ─── Agent Types ───────────────────────────────────────────────────────────────
export type AgentRole =
  | "ceo"
  | "research"
  | "coding"
  | "security"
  | "data"
  | "writer"
  | "critic"
  | "memory"
  | "execution";

export type AgentStatus = "active" | "idle" | "processing" | "error" | "offline";

export interface Agent {
  id: string;
  name: string;
  role: AgentRole;
  status: AgentStatus;
  objective: string;
  reasoning: string;
  confidence: number;
  memoryUsage: number;
  cpuUsage: number;
  activeTasks: number;
  totalTasksCompleted: number;
  avatar: string;
  color: string;
}

// ─── Research Types ────────────────────────────────────────────────────────────
export interface ResearchPaper {
  id: string;
  title: string;
  authors: string[];
  abstract: string;
  year: number;
  citations: number;
  field: string;
  subfield: string;
  doi: string;
  relevanceScore: number;
}

export interface ResearchCluster {
  id: string;
  name: string;
  papers: ResearchPaper[];
  centroid: [number, number, number];
  color: string;
  trend: "rising" | "stable" | "declining";
}

// ─── Knowledge Graph Types ─────────────────────────────────────────────────────
export interface KnowledgeNode {
  id: string;
  label: string;
  type: "document" | "project" | "team" | "person" | "concept" | "technology";
  size: number;
  position: [number, number, number];
  color: string;
  metadata: Record<string, unknown>;
}

export interface KnowledgeEdge {
  id: string;
  source: string;
  target: string;
  type: string;
  strength: number;
}

export interface KnowledgeGraph {
  nodes: KnowledgeNode[];
  edges: KnowledgeEdge[];
}

// ─── Memory Types ──────────────────────────────────────────────────────────────
export type MemoryType = "semantic" | "episodic" | "knowledge-graph" | "long-term";

export interface MemoryEntry {
  id: string;
  type: MemoryType;
  content: string;
  embedding?: number[];
  timestamp: number;
  relevance: number;
  source: string;
}

// ─── Platform Types ────────────────────────────────────────────────────────────
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  timestamp: number;
  read: boolean;
}

export interface PlatformMetric {
  label: string;
  value: number;
  unit: string;
  change: number;
  trend: "up" | "down" | "stable";
}

// ─── Integration Types ─────────────────────────────────────────────────────────
export type IntegrationType =
  | "github"
  | "gmail"
  | "slack"
  | "notion"
  | "jira"
  | "confluence"
  | "gdrive"
  | "teams"
  | "discord"
  | "linear"
  | "dropbox";

export interface Integration {
  id: string;
  type: IntegrationType;
  name: string;
  connected: boolean;
  lastSync: number;
  documentsIndexed: number;
}
