export function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div style={{ border: "1px solid var(--border-strong)", padding: 18, backgroundColor: "var(--bg)" }}>
      <small style={{ color: "var(--text-muted)", textTransform: "uppercase", fontSize: 11, letterSpacing: "0.08em", fontWeight: 700 }}>
        {label}
      </small>
      <strong style={{ display: "block", marginTop: 8, fontSize: 22, color: "var(--text)", letterSpacing: "-0.02em" }}>
        {value}
      </strong>
    </div>
  );
}
