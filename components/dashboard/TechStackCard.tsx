import type { LanguageStat } from "@/types/github";

// 7 primary rainbow colors followed by extended complementary developer language tones
const RAINBOW_PALETTE = [
  "#EF4444", // Red
  "#F97316", // Orange
  "#F59E0B", // Yellow
  "#10B981", // Green
  "#06B6D4", // Cyan / Blue-Green
  "#3B82F6", // Blue / Indigo
  "#8B5CF6", // Violet
  // Extended colors if stack contains more than 7 languages
  "#EC4899", // Pink / Magenta
  "#14B8A6", // Teal
  "#A855F7", // Purple
  "#E11D48", // Rose
  "#6366F1", // Indigo
  "#84CC16", // Lime
  "#D97706", // Amber
];

function getLanguageColor(index: number): string {
  return RAINBOW_PALETTE[index % RAINBOW_PALETTE.length];
}

export function TechStackCard({ languages }: { languages: LanguageStat[] }) {
  return (
    <article className="card" style={{ padding: 24 }} id="tech-stack-card">
      <h2 style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em", marginBottom: 16 }}>
        Tech Stack Distribution
      </h2>
      <div style={{ display: "grid", gap: 14 }}>
        {languages.length === 0 ? (
          <p style={{ color: "var(--text-muted)", fontSize: 14 }}>No language data found.</p>
        ) : null}
        {languages.map((language, index) => {
          const color = getLanguageColor(index);
          return (
            <div key={language.name} id={`tech-stack-item-${index}`}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: 8,
                      height: 8,
                      backgroundColor: color,
                      display: "inline-block",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontWeight: 600, color: "var(--text)" }}>{language.name}</span>
                </div>
                <span style={{ color: "var(--text-secondary)", fontFamily: "monospace", fontSize: 13 }}>
                  {language.percentage}%
                </span>
              </div>
              <div style={{ height: 6, background: "var(--border-strong)", width: "100%" }}>
                <div
                  style={{
                    width: `${language.percentage}%`,
                    height: "100%",
                    backgroundColor: color,
                    transition: "width 0.3s ease",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}

