import { create } from 'zustand';
import type { AgentRole, AgentStatus } from '@/types';

export interface Agent {
  id: string;
  name: string;
  role: AgentRole;
  status: AgentStatus;
  confidence: number;
  currentTask?: string;
}

interface AppState {
  // Global App State
  isCommandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  
  // Agent Ecosystem State
  agents: Agent[];
  updateAgent: (id: string, updates: Partial<Agent>) => void;
  
  // AI Chat State
  isThinking: boolean;
  setThinking: (thinking: boolean) => void;
}

const initialAgents: Agent[] = [
  { id: 'a1', name: 'Commander', role: 'ceo', status: 'idle', confidence: 0.99 },
  { id: 'a2', name: 'Researcher', role: 'research', status: 'idle', confidence: 0.95 },
  { id: 'a3', name: 'Synthesizer', role: 'data', status: 'idle', confidence: 0.92 },
  { id: 'a4', name: 'Critic', role: 'critic', status: 'idle', confidence: 0.98 },
  { id: 'a5', name: 'Coder', role: 'coding', status: 'idle', confidence: 0.94 },
  { id: 'a6', name: 'Explorer', role: 'writer', status: 'idle', confidence: 0.89 },
  { id: 'a7', name: 'Observer', role: 'security', status: 'idle', confidence: 0.97 },
  { id: 'a8', name: 'Architect', role: 'execution', status: 'idle', confidence: 0.96 },
  { id: 'a9', name: 'Librarian', role: 'memory', status: 'idle', confidence: 0.99 },
];

export const useAppStore = create<AppState>((set) => ({
  isCommandPaletteOpen: false,
  setCommandPaletteOpen: (open) => set({ isCommandPaletteOpen: open }),
  
  agents: initialAgents,
  updateAgent: (id, updates) => set((state) => ({
    agents: state.agents.map((agent) => 
      agent.id === id ? { ...agent, ...updates } : agent
    )
  })),

  isThinking: false,
  setThinking: (thinking) => set({ isThinking: thinking }),
}));
