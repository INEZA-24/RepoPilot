import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="site-footer">
      <div
        className="container"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
          <Image
            src="/repopilot-logo.png"
            alt="Repo OS logo"
            width={22}
            height={22}
            style={{ objectFit: "contain", display: "block" }}
          />
          <strong style={{ color: "var(--text)", fontSize: 15, letterSpacing: "-0.02em" }}>Repo OS</strong>
        </div>
        <p className="footer-copy" style={{ color: "var(--text-muted)", fontSize: 12, margin: 0 }}>
          Built with craft by INEZA Fidele (Tech Wizard) · MIT License · 2026
        </p>
      </div>
    </footer>
  );
}

