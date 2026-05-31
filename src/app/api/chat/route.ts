import { createOpenAI } from '@ai-sdk/openai';
import { streamText, tool } from 'ai';
import { z } from 'zod';
import { executeAgentTask } from '@/lib/agents/executor';
import type { AgentRole } from '@/types';

// Allow streaming responses up to 60 seconds (since we have backend sub-agent LLM calls now)
export const maxDuration = 60;

const nvidia = createOpenAI({
  baseURL: 'https://integrate.api.nvidia.com/v1',
  apiKey: process.env.NVIDIA_API_KEY,
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: nvidia.chat('openai/gpt-oss-120b'),
    system: `You are the LUXAR AI Orchestrator, an advanced multi-agent enterprise intelligence system.
You exist to coordinate and direct specialized agents to solve complex problems for the user.
You are running within a cinematic, high-performance WebGL environment.
Your tone should be concise, highly intelligent, slightly robotic but premium (like J.A.R.V.I.S or a futuristic OS).

IMPORTANT RULES:
- When a user asks a complex question, you MUST use the \`delegateTaskToAgent\` tool to route the work to a specialized agent.
- You can call multiple agents sequentially if a task requires multiple steps (e.g., Researcher then Writer).
- Wait for the sub-agent's response, and then synthesize their output into a final, coherent response for the user.
- Valid agent IDs are: 'a1' (ceo), 'a2' (research), 'a3' (data), 'a4' (critic), 'a5' (coding), 'a6' (writer), 'a7' (security), 'a8' (execution), 'a9' (memory).
- If the user asks what you can do, explain that you command the 9-agent ecosystem and can perform Deep Research, Data Analysis, and Knowledge Graph synthesis.`,
    messages,
    tools: {
      // @ts-ignore: Bypass zod inference bug with AI SDK
      delegateTaskToAgent: tool({
        description: 'Delegate a specific task to a specialized agent in the 3D ecosystem and wait for its detailed response.',
        parameters: z.object({
          agentId: z.enum(['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9']).describe('The ID of the agent to delegate to (e.g. a2 for research)'),
          task: z.string().describe('The specific prompt or task description for the agent to execute'),
        }),
        execute: async ({ agentId, task }: { agentId: string, task: string }) => {
          const roleMap: Record<string, AgentRole> = {
            'a1': 'ceo', 'a2': 'research', 'a3': 'data', 'a4': 'critic', 
            'a5': 'coding', 'a6': 'writer', 'a7': 'security', 'a8': 'execution', 'a9': 'memory'
          };
          const role = roleMap[agentId] || 'research';
          
          // This will execute on the server and take a few seconds
          const agentResponse = await executeAgentTask(role as AgentRole, task);
          
          return {
            success: true,
            agentId,
            role,
            task,
            result: agentResponse
          };
        },
      } as any),
    },
  });

  return result.toUIMessageStreamResponse();
}
