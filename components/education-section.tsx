"use client";

import React from "react";
import { motion } from "motion/react";
import { EDUCATION_LIST } from "@/lib/constants";
import { GraduationCap, Award, BookOpen, CheckCircle } from "lucide-react";

export default function EducationSection() {
  return (
    <section
      id="education"
      className="relative py-24 md:py-32 overflow-hidden border-b border-zinc-900"
    >
      {/* Background blurs */}
      <div className="absolute top-[40%] right-10 w-80 h-80 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header copy */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono tracking-[0.25em] text-blue-500 uppercase font-semibold"
          >
            EDUCATION
          </motion.span>
          
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-4 mb-4 text-gradient"
          >
            Academic Background
          </motion.h3>
        </div>

        {/* Education Dual Layout Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {EDUCATION_LIST.map((edu, idx) => {
            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6, ease: "easeOut" }}
                className="relative glass-card rounded-2xl p-6 md:p-8 bg-zinc-950/40 border border-zinc-850 hover:border-zinc-750/50 transition-all duration-300 group interactive-hover flex flex-col justify-between"
              >
                <div>
                  {/* Status header badge */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-805 flex items-center justify-center text-blue-400 font-bold shadow-lg">
                      {edu.id === "bcs" ? (
                        <GraduationCap className="w-6 h-6 text-blue-400" />
                      ) : (
                        <BookOpen className="w-5 h-5 text-purple-400" />
                      )}
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900/80 border border-zinc-800 rounded-full text-[10px] font-mono tracking-wider text-emerald-400 uppercase">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                      {edu.status}
                    </span>
                  </div>

                  {/* Institution Details */}
                  <div className="mb-6">
                    <h4 className="text-xl font-bold tracking-tight text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {edu.degree}
                    </h4>
                    
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400 font-mono tracking-wide">
                      <span className="text-zinc-200">{edu.institution}</span>
                      <span className="text-zinc-650">•</span>
                      <span>{edu.period}</span>
                    </div>
                  </div>

                  {/* Core curriculum tag points */}
                  <div className="mb-6">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-3 block">
                      Targeted Studies & Courses
                    </span>
                    
                    <div className="flex flex-wrap gap-1.5">
                      {edu.subjects.map((subj, subjIdx) => (
                        <span
                          key={subjIdx}
                          className="px-2.5 py-1 bg-zinc-900/80 border border-zinc-850 rounded-lg text-xs font-mono text-zinc-400"
                        >
                          {subj}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Academic Highlights */}
                <div className="pt-6 border-t border-zinc-900/60 flex items-start gap-3 mt-6">
                  <Award className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-zinc-400 leading-relaxed font-light">
                    {edu.achievement}
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
