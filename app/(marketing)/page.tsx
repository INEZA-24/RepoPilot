import { FinalCTA } from "@/components/landing/FinalCTA";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { HowRepoOSHelps } from "@/components/landing/HowRepoOSHelps";
import { ProblemSection } from "@/components/landing/ProblemSection";
import { RealCapabilities } from "@/components/landing/RealCapabilities";

export default function MarketingPage() {
  return (
    <main className="site-main" id="landing-page">
      <Hero />
      <ProblemSection />
      <HowRepoOSHelps />
      <RealCapabilities />
      <HowItWorks />
      <FinalCTA />
    </main>
  );
}
