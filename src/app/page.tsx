"use client";

import HeroSection from "@/components/HeroSection";
import StatementSection from "@/components/StatementSection";
import FeatureSplit from "@/components/FeatureSplit";
import StatsBar from "@/components/StatsBar";
import AtmosphericSection from "@/components/AtmosphericSection";
import MarqueeStatement from "@/components/MarqueeStatement";
import PerksSection from "@/components/PerksSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <StatementSection />
      <FeatureSplit />
      <StatsBar />
      <AtmosphericSection />
      <MarqueeStatement />
      <PerksSection />
      <Footer />
    </main>
  );
}
