import React from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeTicker from "@/components/MarqueeTicker";
import AboutSection from "@/components/AboutSection";
import CaseStudies from "@/components/CaseStudies";
import SkillsSection from "@/components/SkillsSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import EducationCertifications from "@/components/EducationCertifications";
import DesignPhilosophy from "@/components/DesignPhilosophy";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import RetroAIBot from "@/components/RetroAIBot";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-surface-canvas text-text-primary flex flex-col selection:bg-border-subtle selection:text-text-primary">
      {/* Sticky Navigation Bar */}
      <Navbar />

      {/* Hero with Ghosting & Double Exposure Visual Portrait */}
      <HeroSection />

      {/* UI/UX & AI Master Toolkit Marquee */}
      <MarqueeTicker />

      {/* Bio, Identity & Persona Showcase (About Me) */}
      <AboutSection />

      {/* Featured Case Studies & Work Deep Dives */}
      <CaseStudies />

      {/* Core Skills & Master Tooling Stack */}
      <SkillsSection />

      {/* 6+ Years Experience Timeline & Bento Grid */}
      <ExperienceTimeline />

      {/* Education, Bootcamps & Verified Credentials */}
      <EducationCertifications />

      {/* Design Philosophy & 4-Stage UX Lifecycle */}
      <DesignPhilosophy />

      {/* Interactive Contact Hub & Booking */}
      <ContactSection />

      {/* Site Footer */}
      <Footer />

      {/* 70s Retro TV AI Robot Assistant Mascot */}
      <RetroAIBot />
    </main>
  );
}
