"use client";

import React from "react";
import LoadingScreen from "@/components/loading-screen";
import CustomCursor from "@/components/custom-cursor";
import ScrollProgressBar from "@/components/scroll-progress";
import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import SkillsSection from "@/components/skills-section";
import ProjectsSection from "@/components/projects-section";
import ExperienceSection from "@/components/experience-section";
import EducationSection from "@/components/education-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import BackToTop from "@/components/back-to-top";

export default function Home() {
  return (
    <>
      {/* 1. Loading Screen Preloader Overlay */}
      <LoadingScreen />

      {/* 2. Custom Hover-Sensitive Spring Cursor (Desktop-Only) */}
      <CustomCursor />

      {/* 3. Top Scrolling Tracker Progress Bar */}
      <ScrollProgressBar />

      {/* 4. Fine Grain Noise Texture Overlay */}
      <div className="noise-overlay" />

      {/* 5. Fixed blurring Glassmorphic Header Menu */}
      <Navbar />

      {/* 6. Layout Main Contents Chapters */}
      <main className="relative z-10 w-full min-h-screen">
        
        {/* Section 1: Hero Cover Gate */}
        <HeroSection />

        {/* Section 2: About Me narrative profiling */}
        <AboutSection />

        {/* Section 3: Professional Skills categorized grid cards */}
        <SkillsSection />

        {/* Section 4: Projects Showcase filtered galleries */}
        <ProjectsSection />

        {/* Section 5: Real-world Experience chronological timelines */}
        <ExperienceSection />

        {/* Section 6: Education status monitors */}
        <EducationSection />

        {/* Section 8: Action Mail forms */}
        <ContactSection />

      </main>

      {/* 7. Footer brand monographs and copyrights */}
      <Footer />

      {/* 8. Back To Top Floating Action Chevron */}
      <BackToTop />
    </>
  );
}
