"use client";

import { useState } from "react";
import { hasDisplayableIssueLink, parseDisplayableFallbackAnalysis } from "@/lib/ai/displayableFallback";
import type { AIEntryPointAnalysis, ContributorProfile, EntryPointRecommendation } from "@/types/entryPoints";

const EFFORT_LABELS: Record<EntryPointRecommendation["estimatedEffort"], string> = {
  "under-1-hour": "Under 1 hour",
  "1-3-hours": "1–3 hours",
  "3-5-hours": "3–5 hours",
  "multi-session": "Multiple sessions",
};

export function AIEntryPointsCard({ repoUrl }: { repoUrl: string }) {
  const [experienceLevel, setExperienceLevel] = useState<ContributorProfile["experienceLevel"]>("beginner");
  const [preferredContributionType, setPreferredContributionType] =
    useState<ContributorProfile["preferredContributionType"]>("any");
  const [skills, setSkills] = useState("");
  const [goal, setGoal] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [analysis, setAnalysis] = useState<AIEntryPointAnalysis | null>(null);

  async function generate() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/entry-points", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          repoUrl,
          profile: {
            experienceLevel,
            preferredContributionType,
            skills: skills
              .split(",")
              .map((skill) => skill.trim())
              .filter(Boolean),
            goal: goal.trim(),
          },
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        const fallback = parseDisplayableFallbackAnalysis(data);

        if (fallback) {
          setAnalysis(fallback);
          return;
        }

        throw new Error(data.error ?? "Unable to generate contribution missions.");
      }

      setAnalysis(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error while generating contribution missions.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card" style={{ padding: 32, marginTop: 24 }} id="ai-entry-points-card">
      <span className="eyebrow" id="missions-eyebrow">
        CONTRIBUTOR INTELLIGENCE
      </span>
      <h2 style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 8, color: "#FFFFFF" }}>
        Find Your Best Contribution Missions
      </h2>
      <p style={{ color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.6, maxWidth: 840 }}>
        Specify your skills and contribution preference. Your profile customizes recommended missions, while repository evidence ensures each task is grounded in real code and active issues.
      </p>

      <div className="ai-form-grid" style={{ marginTop: 24 }}>
        <label className="form-field">
          <span className="field-label">Experience level</span>
          <select
            className="select-editorial"
            value={experienceLevel}
            onChange={(event) => setExperienceLevel(event.target.value as ContributorProfile["experienceLevel"])}
            id="select-experience-level"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </label>
        <label className="form-field">
          <span className="field-label">Preferred contribution</span>
          <select
            className="select-editorial"
            value={preferredContributionType}
            onChange={(event) =>
              setPreferredContributionType(event.target.value as ContributorProfile["preferredContributionType"])
            }
            id="select-contribution-type"
          >
            <option value="any">Any suitable contribution</option>
            <option value="code">Code</option>
            <option value="documentation">Documentation</option>
            <option value="tests">Tests</option>
            <option value="bug-fixes">Bug fixes</option>
          </select>
        </label>
        <label className="form-field">
          <span className="field-label">Known skills</span>
          <input
            className="input-editorial-standalone"
            value={skills}
            onChange={(event) => setSkills(event.target.value)}
            placeholder="TypeScript, Python, React"
            id="input-skills"
          />
          <span className="helper-text">Separate skills with commas.</span>
        </label>
      </div>

      <label className="form-field" style={{ marginTop: 16 }}>
        <span className="field-label">Contribution goal (optional)</span>
        <input
          className="input-editorial-standalone"
          value={goal}
          onChange={(event) => setGoal(event.target.value)}
          placeholder="For example: make my first meaningful documentation or test contribution"
          maxLength={160}
          id="input-goal"
        />
      </label>

      <div className="info-panel" style={{ marginTop: 20 }}>
        <strong style={{ color: "var(--text)", display: "block", marginBottom: 4 }}>
          Effort estimates and schedule flexibility
        </strong>
        <div className="helper-text">
          Each generated mission provides an approximate completion time so you can match tasks to your availability.
        </div>
      </div>

      <button
        className="btn btn-primary"
        onClick={generate}
        disabled={loading}
        aria-busy={loading}
        style={{ marginTop: 20 }}
        id="btn-generate-missions"
      >
        {loading ? (
          <>
            <span className="spinner" aria-hidden="true" /> Generating missions…
          </>
        ) : (
          "Generate contribution missions →"
        )}
      </button>

      {error ? <p role="alert" className="error-text" id="missions-error-msg">{error}</p> : null}

      {analysis ? <MissionResults analysis={analysis} /> : null}
    </section>
  );
}

function MissionResults({ analysis }: { analysis: AIEntryPointAnalysis }) {
  return (
    <div style={{ marginTop: 32, display: "grid", gap: 16 }} id="mission-results-list">
      <div className="chip-row">
        <span className="chip">{analysis.recommendations.length} missions generated</span>
        <span className="chip">
          Source:{" "}
          {analysis.source === "nemotron"
            ? "NVIDIA Nemotron + verified evidence"
            : analysis.source === "gemini"
            ? "Google Gemini 3.7 + verified evidence"
            : "Verified heuristic engine"}
        </span>
      </div>
      {analysis.recommendations.length === 0 ? (
        <p style={{ color: "var(--text-muted)", fontSize: 14 }}>
          No suitable contribution missions were found from the available repository evidence.
        </p>
      ) : null}
      {analysis.recommendations.map((recommendation, index) => (
        <article
          key={recommendation.id}
          className="elevated-card"
          style={{ padding: 24, backgroundColor: "var(--bg-elevated)", border: "1px solid var(--border-strong)" }}
          id={`mission-card-${index}`}
        >
          <div className="chip-row">
            <span className="chip" style={{ backgroundColor: "var(--paper)", color: "var(--paper-text)", fontWeight: 700 }}>
              Mission {index + 1}
            </span>
            <span className="chip">{recommendation.type}</span>
            <span className="chip">{recommendation.difficulty}</span>
            <span className="chip">{EFFORT_LABELS[recommendation.estimatedEffort]}</span>
            <span className="chip">{recommendation.confidence} confidence</span>
          </div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, color: "#FFFFFF", letterSpacing: "-0.015em" }}>
            {recommendation.title}
          </h3>
          <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.6, marginBottom: 14 }}>
            {recommendation.summary}
          </p>
          {hasDisplayableIssueLink(recommendation) ? (
            <div style={{ marginBottom: 16 }}>
              <a
                href={recommendation.issueUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
                style={{ fontSize: 13, padding: "6px 14px" }}
              >
                Open verified issue #{recommendation.issueNumber} ↗
              </a>
            </div>
          ) : null}
          <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
            <h4 style={{ fontSize: 14, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--neutral-surface)" }}>
              Why this mission fits
            </h4>
            <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.55 }}>
              {recommendation.whyItFits}
            </p>
            <List title="Skills involved" items={recommendation.skillsRequired} />
            <List title="How to begin" items={recommendation.firstSteps} />
            <List title="Repository evidence" items={recommendation.evidence} />
            <List title="Check before starting" items={recommendation.warnings} />
            {recommendation.filesToRead.length ? (
              <div style={{ marginTop: 8 }}>
                <h4 style={{ fontSize: 14, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--neutral-surface)", marginBottom: 8 }}>
                  Files to inspect
                </h4>
                <ul style={{ listStyle: "none", display: "grid", gap: 6 }}>
                  {recommendation.filesToRead.map((file) => (
                    <li key={file.path} style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                      <code style={{ fontFamily: "monospace", color: "var(--paper)", backgroundColor: "var(--bg)", padding: "2px 6px", border: "1px solid var(--border)" }}>
                        {file.path}
                      </code>{" "}
                      — {file.reason}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </article>
      ))}
      <List title="Analysis limitations" items={analysis.limitations} />
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return items.length ? (
    <div style={{ marginTop: 8 }}>
      <h4 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--neutral-surface)", marginBottom: 6 }}>
        {title}
      </h4>
      <ul style={{ listStyle: "none", display: "grid", gap: 4 }}>
        {items.map((item) => (
          <li key={item} style={{ fontSize: 13, color: "var(--text-secondary)", display: "flex", gap: 8 }}>
            <span style={{ color: "var(--neutral-surface)" }}>—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  ) : null;
}
