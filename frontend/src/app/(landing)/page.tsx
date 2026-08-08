import { LandingNav } from "@/components/landing/landing-nav";
import { HeroSection } from "@/components/landing/hero-section";
import { TrustedBySection } from "@/components/landing/trusted-by-section";
import { ProblemSection } from "@/components/landing/problem-section";
import { SolutionSection } from "@/components/landing/solution-section";
import { CapabilitiesSection } from "@/components/landing/capabilities-section";
import { STILWorkflowSection } from "@/components/landing/stil-workflow-section";
import { ArchitectureSection } from "@/components/landing/architecture-section";
import { WhySentinelSection } from "@/components/landing/why-sentinel-section";
import { DashboardPreviewSection } from "@/components/landing/dashboard-preview-section";
import { RoadmapSection } from "@/components/landing/roadmap-section";
import { CTASection } from "@/components/landing/cta-section";
import { LandingFooter } from "@/components/landing/landing-footer";

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <LandingNav />
      <HeroSection />
      <TrustedBySection />
      <ProblemSection />
      <SolutionSection />
      <CapabilitiesSection />
      <STILWorkflowSection />
      <ArchitectureSection />
      <WhySentinelSection />
      <DashboardPreviewSection />
      <RoadmapSection />
      <CTASection />
      <LandingFooter />
    </main>
  );
}
