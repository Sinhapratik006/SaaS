"use client";

import { useUI } from "@/context/WorkspaceProvider";
import LandingNav from "@/components/landing/LandingNav";
import Hero from "@/components/landing/Hero";
import ToolsSection from "@/components/landing/ToolsSection";
import Pricing from "@/components/landing/Pricing";
import Faq from "@/components/landing/Faq";
import SiteFooter from "@/components/landing/SiteFooter";

export default function LandingPage() {
  const { c } = useUI();
  return (
    <div style={{ background: c.bg, color: c.text, minHeight: "100vh" }}>
      <LandingNav />
      <Hero />
      <ToolsSection />
      <Pricing />
      <Faq />
      <SiteFooter />
    </div>
  );
}
