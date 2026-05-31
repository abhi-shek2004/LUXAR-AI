"use client";
import React from "react";
import { Navigation } from "@/components/landing/Navigation";
import { HeroSection } from "@/components/landing/HeroSection";
import { ResearchSection } from "@/components/landing/ResearchSection";
import { AgentSection } from "@/components/landing/AgentSection";
import { EnterpriseSection } from "@/components/landing/EnterpriseSection";
import { MemorySection } from "@/components/landing/MemorySection";
import { MetricsSection } from "@/components/landing/MetricsSection";
import { CTASection } from "@/components/landing/CTASection";
import { Footer } from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <main className="relative min-h-screen bg-void overflow-hidden">
      <Navigation />
      <HeroSection />

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-neural-light/20 to-transparent" />

      <ResearchSection />

      <div className="w-full h-px bg-gradient-to-r from-transparent via-quantum-light/20 to-transparent" />

      <AgentSection />

      <div className="w-full h-px bg-gradient-to-r from-transparent via-plasma-light/20 to-transparent" />

      <EnterpriseSection />

      <div className="w-full h-px bg-gradient-to-r from-transparent via-energy-light/20 to-transparent" />

      <MemorySection />

      <div className="w-full h-px bg-gradient-to-r from-transparent via-neural-light/20 to-transparent" />

      <MetricsSection />

      <CTASection />
      <Footer />
    </main>
  );
}
