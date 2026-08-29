import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header" id="site-header">
      <div className="container site-header__inner">
        <Link className="brand-mark" href="/" aria-label="Repo OS home" id="brand-home-link">
          <Image
            src="/repopilot-logo.png"
            alt="Repo OS logo"
            width={30}
            height={30}
            priority
            style={{ objectFit: "contain", display: "block" }}
          />
          <span>Repo OS</span>
        </Link>
        <nav className="site-nav" aria-label="Primary navigation" id="primary-nav">
          <Link className="nav-link" href="/#product-story" id="nav-story">Product</Link>
          <Link className="nav-link" href="/#how-it-works" id="nav-how-it-works">How it works</Link>
          <Link className="nav-link" href="/about" id="nav-about">About</Link>
          <a
            className="nav-link"
            href="https://github.com/INEZA-24/RepoPilot"
            target="_blank"
            rel="noreferrer"
            aria-label="View Repo OS on GitHub"
            id="nav-github"
          >
            GitHub ↗
          </a>
          <Link className="btn btn-primary" href="/#analyze-repository" id="nav-cta-analyze">
            Explore a repository →
          </Link>
        </nav>
      </div>
    </header>
  );
}
