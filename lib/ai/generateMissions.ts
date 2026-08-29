import { generateEntryPointsWithGemini } from "./gemini";
import { generateEntryPointsWithNvidia, NVIDIA_MODEL_FALLBACK } from "./nvidia";
import type { AIEntryPointAnalysis } from "@/types/entryPoints";

export type AIProviderResult = {
  analysis: AIEntryPointAnalysis;
  provider: "nemotron" | "gemini";
  model: string;
};

export async function generateEntryPointsAI(prompt: { system: string; user: string }): Promise<AIProviderResult> {
  // If NVIDIA key is explicitly provided, prioritize NVIDIA Nemotron
  if (process.env.NVIDIA_API_KEY) {
    const model = process.env.NVIDIA_MODEL || NVIDIA_MODEL_FALLBACK;
    const analysis = await generateEntryPointsWithNvidia(prompt);
    return {
      analysis,
      provider: "nemotron",
      model,
    };
  }

  // Next prioritize Google Gemini (natively enabled in AI Studio)
  if (process.env.GEMINI_API_KEY) {
    const analysis = await generateEntryPointsWithGemini(prompt);
    return {
      analysis,
      provider: "gemini",
      model: "gemini-3.7-flash",
    };
  }

  throw new Error("No AI provider API key configured (neither NVIDIA_API_KEY nor GEMINI_API_KEY).");
}
