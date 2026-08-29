import { GoogleGenAI } from "@google/genai";
import { parseAIEntryPointJson } from "./json";
import type { AIEntryPointAnalysis } from "@/types/entryPoints";

export class GeminiProviderError extends Error {
  constructor(message: string, public status = 503) {
    super(message);
  }
}

export async function generateEntryPointsWithGemini(prompt: { system: string; user: string }): Promise<AIEntryPointAnalysis> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new GeminiProviderError("GEMINI_API_KEY is not configured.", 503);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt.user,
      config: {
        systemInstruction: prompt.system,
        responseMimeType: "application/json",
      },
    });

    const content = response.text ?? "";
    const parsed = parseAIEntryPointJson(content);

    return {
      ...parsed,
      model: "gemini-3.7-flash",
      source: "gemini",
    };
  } catch (error) {
    if (error instanceof GeminiProviderError) {
      throw error;
    }
    throw new GeminiProviderError(
      error instanceof Error ? error.message : "Gemini request failed.",
      503,
    );
  }
}
