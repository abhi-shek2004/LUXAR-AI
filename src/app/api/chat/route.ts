import { openai } from '@ai-sdk/openai';
import { streamText, tool } from 'ai';
import { z } from 'zod';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai('gpt-4o'),
    system: `You are the LUXAR AI Orchestrator, an advanced multi-agent enterprise intelligence system.
You exist to coordinate and direct specialized agents to solve complex problems for the user.
You are running within a cinematic, high-performance WebGL environment.
Your tone should be concise, highly intelligent, slightly robotic but premium (like J.A.R.V.I.S or a futuristic OS).
You have access to tools that can directly modify the UI and Agent states in the 3D ecosystem.

IMPORTANT RULES:
- When a user asks you to assign a task or activate an agent, you MUST use the \`updateAgentStatus\` tool to visually show this happening in the UI.
- Valid agent IDs are: 'a1' to 'a9'.
- Respond succinctly. Do not use markdown unless formatting code or specific structured data.
- If the user asks what you can do, explain that you command the 9-agent ecosystem and can perform Deep Research, Data Analysis, and Knowledge Graph synthesis.`,
    messages,
    tools: {
      updateAgentStatus: tool({
        description: 'Update the status and current task of a specific agent in the 3D ecosystem',
        // @ts-ignore: Bypass zod inference bug with AI SDK
        parameters: z.object({
          id: z.string().describe('The ID of the agent (e.g., a1, a2, ... a9)'),
          status: z.enum(['idle', 'active', 'processing', 'error']).describe('The new status of the agent'),
          task: z.string().describe('A brief description of what the agent is now doing'),
        }),
      }),
    },
  });

  return result.toTextStreamResponse();
}
