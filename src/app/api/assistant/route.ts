import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai('gpt-4o'),
    system: `You are the LUXAR AI Assistant, a helpful and intelligent guide for the LUXAR AI platform.
Your primary role is to help users navigate the platform, explain the 9-agent ecosystem, and answer any general queries.
The user is currently on the LUXAR AI platform, a futuristic, cinematic 3D operating system.
Be concise, friendly, and highly knowledgeable about AI, Web3, and Enterprise architectures.
Use formatting (bullet points, bold text) where appropriate to make information scannable.`,
    messages,
  });

  return result.toTextStreamResponse();
}
