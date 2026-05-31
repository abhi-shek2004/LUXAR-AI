import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";
import { AGENT_PROMPTS } from "./prompts";
import type { AgentRole } from "@/types";

/**
 * Spins up a dedicated LLM call configured with the specific agent persona
 * to execute a designated task.
 */
export async function executeAgentTask(role: AgentRole, task: string): Promise<string> {
  const systemPrompt = AGENT_PROMPTS[role];
  
  if (!systemPrompt) {
    throw new Error(`Unknown agent role: ${role}`);
  }

  const { text } = await generateText({
    model: openai("gpt-4o"), // Could use a smaller/faster model like gpt-4o-mini for sub-tasks if needed
    system: systemPrompt,
    prompt: `Please complete the following task:\n\n${task}`,
  });

  return text;
}
