"use client";

import React from "react";
import { motion } from "motion/react";
import { SKILL_CATEGORIES } from "@/lib/constants";
import { Code, Terminal, Palette, Video, Sparkles, Star } from "lucide-react";

// Lucide Icon Mapper
function getCategoryIcon(iconName: string) {
  switch (iconName) {
    case "Code":
      return <Code className="w-5 h-5 text-blue-400" />;
    case "Terminal":
      return <Terminal className="w-5 h-5 text-purple-400" />;
    case "Palette":
      return <Palette className="w-5 h-5 text-pink-400" />;
    case "Video":
      return <Video className="w-5 h-5 text-orange-400" />;
    case "Sparkles":
      return <Sparkles className="w-5 h-5 text-cyan-400" />;
    case "Star":
      return <Star className="w-5 h-5 text-green-400" />;
    default:
      return <Code className="w-5 h-5 text-zinc-400" />;
  }
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 overflow-hidden border-b border-zinc-900"
    >
      {/* Background soft blurs */}
      <div className="absolute top-[20%] right-10 w-96 h-96 bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] left-10 w-96 h-96 bg-purple-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header Copy */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono tracking-[0.25em] text-blue-500 uppercase font-semibold"
          >
            SKILLS & EXPERTISE
          </motion.span>
          
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-4 mb-6 text-gradient"
          >
            Tools I Use to Build and Create
          </motion.h3>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed"
          >
            A curated set of technologies, tools, and disciplines I&apos;ve honed through academic projects, online training curricula, and real-world client briefs.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                className="relative glass-card rounded-2xl p-6 border border-zinc-850 bg-zinc-950/40 hover:border-zinc-700/60 transition-all duration-300 group interactive-hover overflow-hidden"
              >
                {/* Thin top color strip */}
                <div className={`absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r ${category.color} opacity-40 group-hover:opacity-100 transition-opacity duration-300`} />

                {/* Card Title Header */}
                <div className="flex items-center gap-3.5 mb-5 relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-md">
                    {getCategoryIcon(category.icon)}
                  </div>
                  <h4 className="text-sm font-semibold tracking-wide text-white uppercase font-mono">
                    {category.title}
                  </h4>
                </div>

                {/* Skill Pills Box */}
                <div className="flex flex-wrap gap-2 relative z-10">
                  {category.skills.map((skill, skillIdx) => (
                    <span
                      key={skillIdx}
                      className="px-2.5 py-1.5 bg-zinc-900/85 hover:bg-zinc-800/80 hover:text-white border border-zinc-820 rounded-lg text-xs font-mono text-zinc-300 transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Subtle light pulse inner bg glow */}
                <div className={`absolute -bottom-16 -right-16 w-32 h-32 rounded-full bg-gradient-to-br ${category.color} opacity-[0.015] group-hover:opacity-[0.06] blur-2xl transition-all duration-500`} />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
