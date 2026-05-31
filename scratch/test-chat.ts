import { createOpenAI } from "@ai-sdk/openai";
import { streamText, generateText } from "ai";

const nvidia = createOpenAI({
  baseURL: 'https://integrate.api.nvidia.com/v1',
  apiKey: process.env.NVIDIA_API_KEY,
});

async function main() {
  try {
    const result = await generateText({
      model: nvidia.chat('openai/gpt-oss-120b'),
      prompt: "Hello, how are you?",
    });
    console.log("generateText Result:", result.text);

    const stream = streamText({
      model: nvidia.chat('openai/gpt-oss-120b'),
      prompt: "Explain quantum physics briefly.",
    });
    console.log("streamText Result:");
    for await (const chunk of stream.textStream) {
      process.stdout.write(chunk);
    }
    console.log("\nDone");
  } catch (error) {
    console.error("Error:", error);
  }
}

main();
