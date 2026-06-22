"use client";

import React from "react";
import { motion } from "motion/react";
import { EXPERIENCES } from "@/lib/constants";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 overflow-hidden border-b border-zinc-900"
    >
      <div className="absolute top-[30%] left-10 w-90 h-90 bg-indigo-550/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header copy */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono tracking-[0.25em] text-blue-500 uppercase font-semibold"
          >
            EXPERIENCE
          </motion.span>
          
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-4 mb-4 text-gradient"
          >
            My Journey So Far
          </motion.h3>
        </div>

        {/* Vertical Timeline Axis */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main timeline center pillar bar */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[1px] bg-zinc-800/80 -translate-x-1/2 z-0" />

          <div className="space-y-12 relative z-10">
            {EXPERIENCES.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className="flex flex-col md:flex-row items-stretch"
                >
                  {/* Outer flex layout alternating nodes */}
                  {/* Empty Spacer element left for odd rows */}
                  <div className={`hidden md:block md:w-1/2 pr-12 text-right ${isEven ? "order-1" : "order-2 opacity-0 select-nonepointer-events-none"}`}>
                    {/* Placeholder structural frame */}
                  </div>

                  {/* Central Node Dot Tag */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-20 mt-1">
                    <motion.div
                      whileInView={{ scale: [0.8, 1.1, 1] }}
                      viewport={{ once: true, margin: "-100px" }}
                      className="w-5 h-5 rounded-full bg-zinc-950 border border-zinc-700 flex items-center justify-center shadow-lg relative group"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 animate-pulse" />
                    </motion.div>
                  </div>

                  {/* Dynamic Experience Card Content */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                      isEven ? "md:pl-12 order-2" : "md:pr-12 order-1 md:text-right"
                    }`}
                  >
                    <div className="glass-card rounded-2xl p-6 md:p-8 bg-zinc-950/40 relative border border-zinc-850 hover:border-zinc-700/60 transition-all duration-300 group interactive-hover">
                      
                      {/* Top banner tag */}
                      <div className={`flex flex-col md:flex-row md:items-center gap-2 mb-4 ${
                        isEven ? "" : "md:justify-end"
                      }`}>
                        <div className="inline-flex items-center gap-2 text-blue-400 font-mono text-xs font-semibold">
                          <Briefcase className="w-4 h-4" />
                          <span>{exp.type}</span>
                        </div>
                        
                        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      <h4 className="text-lg font-bold tracking-tight text-white mb-1">
                        {exp.role}
                      </h4>
                      
                      <span className="text-xs font-mono text-zinc-400 block mb-4 uppercase tracking-widest font-medium">
                        {exp.company}
                      </span>

                      <p className="text-zinc-400 text-sm font-light leading-relaxed mb-6">
                        {exp.description}
                      </p>

                      {/* Achievements bullets row */}
                      <div className={`space-y-2 ${isEven ? "" : "md:flex md:flex-col md:items-end"}`}>
                        {exp.highlights.map((hlt, hltIdx) => (
                          <div
                            key={hltIdx}
                            className="flex items-center gap-2.5 text-zinc-300 text-xs"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>{hlt}</span>
                          </div>
                        ))}
                      </div>

                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
