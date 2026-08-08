import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sentinel — Enterprise Trust Intelligence Platform",
  description:
    "AI-Powered Trust & Safety Platform for Modern Digital Marketplaces. Detect fraud, counterfeit products, fake reviews, and suspicious behavior with Explainable AI.",
};

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
