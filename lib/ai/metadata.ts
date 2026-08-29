import type { AIEntryPointAnalysis } from "@/types/entryPoints";
import type { RepositoryMetadata } from "@/types/github";

export function normalizeAIMetadata(
  analysis: AIEntryPointAnalysis,
  repository: RepositoryMetadata,
  model: string,
  source: "nemotron" | "gemini" | "heuristic-fallback" = "nemotron",
  generatedAt = new Date().toISOString(),
): AIEntryPointAnalysis {
  return {
    ...analysis,
    repository: repository.full_name,
    generatedAt,
    model,
    source,
  };
}

export function normalizeNemotronMetadata(
  analysis: AIEntryPointAnalysis,
  repository: RepositoryMetadata,
  model: string,
  generatedAt = new Date().toISOString(),
): AIEntryPointAnalysis {
  return normalizeAIMetadata(analysis, repository, model, "nemotron", generatedAt);
}
