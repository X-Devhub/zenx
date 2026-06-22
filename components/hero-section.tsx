"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowDown, Github, Linkedin, Twitter, Youtube, Mail, FileText, ArrowRight, Code, Palette, Sparkles } from "lucide-react";
import { PERSONAL_INFO, PROFESSION_TITLES } from "@/lib/constants";
import Image from "next/image";
import heroAvatar from "@/src/assets/images/hero_avatar_1782121324036.jpg";

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect execution
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullRole = PROFESSION_TITLES[roleIndex];
    const typingSpeed = isDeleting ? 30 : 70;

    if (!isDeleting && displayedText === currentFullRole) {
      // Hold full text before deleting
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === "") {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PROFESSION_TITLES.length);
      }, 150);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(
          isDeleting
            ? currentFullRole.slice(0, displayedText.length - 1)
            : currentFullRole.slice(0, displayedText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const targetPosition = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: targetPosition, behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen py-24 md:py-32 flex items-center justify-center overflow-hidden border-b border-zinc-900"
    >
      {/* Background Dots and Grids */}
      <div className="absolute inset-0 dot-pattern opacity-[0.06] z-0" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0A0A0A] to-transparent z-0" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0A0A0A] to-transparent z-0" />
      
      {/* Ambient background glow */}
      <div className="absolute top-[25%] left-[20%] w-[35rem] h-[35rem] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[15%] w-[30rem] h-[30rem] bg-indigo-505/5 blur-[100px] rounded-full pointer-events-none z-0" />

      {/* Decorative vertical texts present on the borders (from reference design) */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 writing-mode-vertical hidden xl:flex flex-col items-center gap-6 z-10 pointer-events-none select-none">
        <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-zinc-600 rotate-180">
          DESIGN & DEVELOPMENT
        </span>
        <div className="w-[1px] h-20 bg-zinc-800" />
        <span className="text-[10px] font-mono tracking-[0.2em] text-zinc-500">
          NEPAL 🇳🇵
        </span>
      </div>

      <div className="absolute right-6 top-1/2 -translate-y-1/2 writing-mode-vertical hidden xl:flex flex-col items-center gap-6 z-10 pointer-events-none select-none">
        <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-zinc-600">
          STUDENT & CREATOR
        </span>
        <div className="w-[1px] h-20 bg-zinc-800" />
        <span className="text-[10px] font-mono tracking-[0.2em] text-zinc-500">
          EST © 2026
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Block */}
          <div className="lg:col-span-7 flex flex-col items-start text-left lg:pr-6">
            
            {/* Pulsing Status Badge */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800/80 rounded-full mb-6 relative group interactive-hover"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-mono tracking-wider uppercase text-zinc-300">
                {PERSONAL_INFO.status}
              </span>
            </motion.div>

            {/* Title Greeting Header */}
            <motion.span
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-xs font-mono tracking-widest text-zinc-500 uppercase mb-2 block"
            >
              Hi, I&apos;m
            </motion.span>

            {/* Name Wordmark Headline */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-[4.5rem] sm:text-[6rem] lg:text-[7rem] font-bold tracking-tighter leading-none text-white select-none filter drop-shadow-sm mb-4"
            >
              Zen<span className="text-blue-500 font-extrabold">X</span>
            </motion.h1>

            {/* Typewriter role */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="h-8 mb-6 flex items-center"
            >
              <span className="text-sm font-mono text-zinc-400 mr-2 uppercase tracking-wide">
                I&apos;m a
              </span>
              <span className="text-sm font-mono font-medium text-blue-400 uppercase tracking-widest bg-blue-500/10 border border-blue-500/10 px-2.5 py-1 rounded-md mb-0.5">
                {displayedText}
                <span className="animate-pulse font-normal">|</span>
              </span>
            </motion.div>

            {/* Core copy block */}
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-gradient mb-4 text-zinc-100"
            >
              Building Digital Experiences & Designing Visual Stories.
            </motion.h2>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl mb-8 font-light"
            >
              {PERSONAL_INFO.bio}
            </motion.p>

            {/* Buttons Row */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="flex flex-wrap items-center gap-4 mb-8"
            >
              <button
                id="hero-cta-projects"
                onClick={() => handleScrollTo("projects")}
                className="group inline-flex items-center gap-2 px-6 py-3 bg-white text-zinc-950 font-mono text-xs tracking-wider uppercase rounded-xl transition-all duration-300 hover:bg-neutral-200 cursor-pointer shadow-lg hover:shadow-white/5"
              >
                View My Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                id="hero-cta-resume"
                href="#contact"
                onClick={() => handleScrollTo("contact")}
                className="group inline-flex items-center gap-2 px-6 py-3 bg-[#111111]/80 hover:bg-zinc-900 text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-700 font-mono text-xs tracking-wider uppercase rounded-xl transition-all duration-300 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                Download CV
              </a>
            </motion.div>

            {/* Social Channels Log */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 1 }}
              className="flex items-center gap-5 border-t border-zinc-900/60 pt-6 w-full max-w-sm"
            >
              <span className="text-xs font-mono tracking-widest text-zinc-600 uppercase select-none mr-2">
                Profiles
              </span>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 hover:text-white transition-colors duration-200"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 hover:text-white transition-colors duration-200"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>

              <a
                href={PERSONAL_INFO.twitter}
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 hover:text-white transition-colors duration-200"
                aria-label="Twitter Profile"
              >
                <Twitter className="w-5 h-5" />
              </a>

              <a
                href={PERSONAL_INFO.youtube}
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 hover:text-white transition-colors duration-200"
                aria-label="YouTube Channel"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </motion.div>

          </div>

          {/* Right Visual composition (resembling reference style) */}
          <div className="lg:col-span-5 relative w-full flex flex-col justify-center">

            {/* High-Contrast Interactive Portrait Display Card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-square sm:aspect-auto sm:h-[450px] w-full bg-[#0D0D0D] rounded-3xl overflow-hidden glass-card shadow-2xl p-4 flex items-center justify-center border border-zinc-900 group interactive-hover"
            >
              {/* Inner Decorative Grids */}
              <div className="absolute inset-2 border border-zinc-900/60 rounded-2xl pointer-events-none z-20" />
              
              {/* Ambient radial glow under the portrait for color match adaptation */}
              <div className="absolute inset-0 bg-radial-gradient from-blue-500/10 via-indigo-500/5 to-transparent opacity-60 pointer-events-none z-10" />

              {/* Seamless, color-matched wrapper holding the uploaded high-contrast portrait */}
              <div id="portrait-vector-art" className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-2xl">
                <Image
                  src={heroAvatar}
                  alt="ZenX Avatar Profile"
                  className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105 select-none"
                  priority
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual blend overlay matching the exact background hex #0A0A0A and theme colors */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60 pointer-events-none z-10" />
                <div className="absolute inset-0 bg-radial-gradient from-[#0A0A0A]/0 via-[#0A0A0A]/30 to-[#0A0A0A]/85 pointer-events-none z-10" />
              </div>

              {/* Floating element 1: Creative UI/UX Design Badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-10 right-10 flex items-center gap-2 px-3 py-1.5 bg-zinc-950/90 border border-zinc-850/80 rounded-full text-[10px] font-mono tracking-wider uppercase text-zinc-300 z-30"
              >
                <Palette className="w-3.5 h-3.5 text-pink-500" />
                <span>Creative Design</span>
              </motion.div>

              {/* Floating element 2: Production-grade Code Badge */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-12 left-8 flex items-center gap-2 px-3 py-1.5 bg-zinc-950/90 border border-zinc-850/80 rounded-full text-[10px] font-mono tracking-wider uppercase text-zinc-300 z-30"
              >
                <Code className="w-3.5 h-3.5 text-blue-400" />
                <span>Technical Stack</span>
              </motion.div>
            </motion.div>

          </div>

        </div>

        {/* Scroll cues bottom anchor */}
        <div className="absolute bottom-[-16px] left-0 right-0 flex justify-center lg:justify-start">
          <button
            onClick={() => handleScrollTo("about")}
            className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 hover:text-white uppercase tracking-[0.25em] transition-colors group cursor-pointer"
          >
            Scroll down
            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}
