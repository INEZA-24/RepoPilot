import { Features } from "@/components/landing/Features";
import { FinalCta } from "@/components/landing/FinalCta";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { MissionPreview } from "@/components/landing/MissionPreview";
import { Problem } from "@/components/landing/Problem";

export default function MarketingPage() {
  return (
    <main className="site-main">
      <Hero />
      <Problem />
      <Features />
      <HowItWorks />
      <MissionPreview />
      <FinalCta />
    </main>
  );
}
