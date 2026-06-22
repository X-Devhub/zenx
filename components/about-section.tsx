"use client";

import React from "react";
import { motion } from "motion/react";
import { ABOUT_COPY, PERSONAL_INFO } from "@/lib/constants";
import { MapPin, User, Mail, Globe, Sparkles } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 overflow-hidden border-b border-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column (Image & Visual Blob frame) */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Soft decorative gradient background grid bubble */}
            <div className="absolute top-[10%] left-[10%] w-72 h-72 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[13%] right-[13%] w-60 h-60 bg-indigo-500/10 blur-[80px] rounded-full pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative aspect-square w-full max-w-[360px] md:max-w-[400px] bg-[#121212] rounded-3xl overflow-hidden glass-card p-4 flex flex-col justify-between border border-zinc-805/60 shadow-2xl interactive-hover"
            >
              <div className="absolute inset-0 dot-pattern opacity-[0.04]" />
              
              {/* Outer double border */}
              <div className="absolute inset-2 border border-zinc-900 rounded-2xl pointer-events-none" />

              {/* Inside Graphic Pattern representing design & code */}
              <div className="relative w-full h-[85%] bg-gradient-to-br from-zinc-900 to-[#161618] rounded-xl flex items-center justify-center border border-zinc-850 overflow-hidden group">
                <div className="absolute w-56 h-56 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-2xl group-hover:scale-110 transition-transform duration-700" />
                
                {/* Visual typography layout - high-contrast */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-zinc-950 border border-zinc-850 flex items-center justify-center mb-4 shadow-xl">
                    <User className="w-7 h-7 text-blue-400" />
                  </div>
                  <span className="text-4xl font-extrabold tracking-tighter text-white">
                    Z<span className="text-blue-500">X</span>
                  </span>
                  <span className="text-[10px] font-mono tracking-[0.3em] text-zinc-500 uppercase mt-0.5">
                    Creative Core
                  </span>
                </div>

                {/* Vertical and horizontal coordinate lines */}
                <div className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-[1px] bg-zinc-800" />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-[1px] bg-zinc-800" />
                <div className="absolute top-4 left-1/2 -translate-x-1/2 h-4 w-[1px] bg-zinc-800" />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 h-4 w-[1px] bg-zinc-800" />
              </div>

              {/* Location indicator pill on the card footer */}
              <div className="flex items-center justify-between mt-3 px-3 relative z-10">
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                  DEVELOPER / DESIGNER
                </span>
                
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-zinc-950 border border-zinc-850 rounded-full">
                  <MapPin className="w-3 h-3 text-red-400" />
                  <span className="text-[10px] font-mono text-zinc-300">
                    Nepal
                  </span>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Column (Text details) */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Section label */}
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-xs font-mono tracking-[0.25em] text-blue-500 uppercase mb-4 block font-semibold"
            >
              {ABOUT_COPY.label}
            </motion.span>

            {/* Heading text */}
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6 text-gradient"
            >
              {ABOUT_COPY.heading}
            </motion.h3>

            {/* Paragraph body texts */}
            <div className="space-y-4 mb-8 text-sm sm:text-base text-zinc-400 leading-relaxed font-light">
              {ABOUT_COPY.paragraphs.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + idx * 0.1, duration: 0.6 }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Trait pills cards */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-wrap gap-2.5 mb-8"
            >
              {ABOUT_COPY.traits.map((trait, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-mono text-zinc-300"
                >
                  <Sparkles className="w-3 h-3 text-blue-400" />
                  {trait}
                </span>
              ))}
            </motion.div>

            {/* Personal parameters (two columns detailed metrics) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45, duration: 0.8 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-zinc-900 w-full"
            >
              {/* Parameter detail column left */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-0.5">
                    Full Name
                  </span>
                  <span className="text-sm font-medium text-white">
                    {PERSONAL_INFO.fullName}
                  </span>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-0.5">
                    Primary Location
                  </span>
                  <span className="text-sm font-medium text-white flex items-center gap-1.5">
                    {PERSONAL_INFO.location}
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-0.5">
                    Availability Mode
                  </span>
                  <span className="text-sm font-medium text-blue-400">
                    Open for Remote & Collaborative Roles
                  </span>
                </div>
              </div>

              {/* Parameter detail column right */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-0.5">
                    Personal Email
                  </span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-sm font-medium text-zinc-300 hover:text-white transition-colors duration-205 flex items-center gap-1.5"
                  >
                    <Mail className="w-4 h-4 text-zinc-500" />
                    {PERSONAL_INFO.email}
                  </a>
                </div>

                <div className="flex flex-col">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-0.5">
                    Github Directory
                  </span>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-zinc-300 hover:text-white transition-colors duration-205 flex items-center gap-1.5"
                  >
                    <Globe className="w-4 h-4 text-zinc-500" />
                    github.com/X-Devhub
                  </a>
                </div>

                <div className="flex flex-col">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-0.5">
                    Core Status
                  </span>
                  <span className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    Actively Seeking Opportunities
                  </span>
                </div>
              </div>

            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
