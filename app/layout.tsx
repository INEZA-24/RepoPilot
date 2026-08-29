import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Repo OS | Understand Codebases & Find Where to Contribute",
  description:
    "Repo OS helps developers explore unfamiliar open-source repositories, understand how they are structured, and discover realistic places to begin contributing.",
  openGraph: {
    title: "Repo OS | Understand Codebases & Find Where to Contribute",
    description:
      "Repo OS helps developers explore unfamiliar open-source repositories, understand how they are structured, and discover realistic places to begin contributing.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="page-shell">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
