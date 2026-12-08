"use client";

import React, { useState } from "react";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { WordsPreloader } from "./WordsPreloader";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutDaisy } from "./AboutDaisy";
import { ProjectsSection } from "./ProjectsSection";
import { JourneyRoad } from "./JourneyRoad";
import { ServicesSection } from "./ServicesSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";

export function PortfolioShell() {
  const [skillsActive, setSkillsActive] = useState(false);

  return (
    <SmoothScrollProvider>
      <WordsPreloader />
      <Navbar />
      <main>
        <HeroSection
          skillsActive={skillsActive}
          onToggleSkills={() => setSkillsActive((prev) => !prev)}
        />
        <AboutDaisy heroDark={skillsActive} />
        <ProjectsSection />
        <JourneyRoad />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
