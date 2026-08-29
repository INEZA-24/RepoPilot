import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="wordmark" href="/" aria-label="Repo OS home">
          <span className="wordmark__mark" aria-hidden="true">
            <Image src="/repopilot-logo.png" alt="" width={40} height={40} priority className="wordmark__logo" />
          </span>
          <span>Repo OS</span>
        </Link>
        <nav className="site-nav" aria-label="Primary navigation">
          <Link className="nav-link" href="/#how-it-works">How it works</Link>
          <Link className="nav-link" href="/#challenge">The challenge</Link>
          <a className="nav-link" href="https://github.com/INEZA-24/RepoPilot" target="_blank" rel="noreferrer">GitHub</a>
          <Link className="btn btn-primary" href="/analyze">Explore repository <span aria-hidden="true">→</span></Link>
        </nav>
      </div>
    </header>
  );
}
