import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="container site-footer__inner">
        <div className="footer-brand" id="footer-brand-info">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Image
              src="/repopilot-logo.png"
              alt="Repo OS logo"
              width={22}
              height={22}
              style={{ objectFit: "contain", display: "block" }}
            />
            <strong style={{ color: "var(--text)", fontSize: 15, letterSpacing: "-0.02em" }}>Repo OS</strong>
          </div>
          <p className="footer-copy" style={{ marginTop: 4 }}>
            GPS for open source · Open Source Contributor Onboarding Platform
          </p>
          <p className="footer-copy" style={{ color: "var(--text-muted)", fontSize: 12 }}>
            Built with craft by INEZA Fidele (Tech Wizard) · MIT License · 2026
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation" id="footer-links-nav">
          <Link href="/" id="footer-link-home">Home</Link>
          <Link href="/about" id="footer-link-about">About</Link>
          <Link href="/#how-it-works" id="footer-link-works">How it works</Link>
          <a
            href="https://github.com/INEZA-24/RepoPilot"
            target="_blank"
            rel="noreferrer"
            id="footer-link-github"
          >
            GitHub repository ↗
          </a>
        </nav>
      </div>
    </footer>
  );
}
