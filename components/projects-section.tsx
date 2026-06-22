"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS, Project } from "@/lib/constants";
import { ExternalLink, Github, Monitor, Compass, Image as ImageIcon, Film, Layers } from "lucide-react";

const FILTER_TABS = ["All", "Web Dev", "UI Design", "Creative", "Other"];

// Returns a beautiful geometric vector graphic background according to project type
function getProjectPlaceholderVisual(project: Project) {
  switch (project.category) {
    case "Web Dev":
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/80 via-[#121212] to-zinc-900 flex items-center justify-center p-6 text-zinc-700">
          <div className="absolute inset-0 dot-pattern opacity-[0.05]" />
          <div className="relative flex flex-col items-center">
            <Monitor className="w-12 h-12 text-blue-500/40 mb-3" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-600">
              web app interface
            </span>
            <div className="absolute -inset-1 rounded-full bg-blue-500/5 blur-xl" />
          </div>
        </div>
      );
    case "UI Design":
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-pink-950/60 via-[#121212] to-zinc-900 flex items-center justify-center p-6 text-zinc-700">
          <div className="absolute inset-0 dot-pattern opacity-[0.05]" />
          <div className="relative flex flex-col items-center">
            <Compass className="w-12 h-12 text-pink-500/40 mb-3" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-600">
              figma design frames
            </span>
          </div>
        </div>
      );
    case "Creative":
      if (project.title.includes("Video")) {
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-amber-950/60 via-[#121212] to-zinc-900 flex items-center justify-center p-6 text-zinc-700">
            <div className="absolute inset-0 dot-pattern opacity-[0.05]" />
            <div className="relative flex flex-col items-center">
              <Film className="w-12 h-12 text-amber-500/40 mb-3" />
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-600">
                multimedia timeline
              </span>
            </div>
          </div>
        );
      }
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-orange-950/60 via-[#121212] to-zinc-900 flex items-center justify-center p-6 text-zinc-700">
          <div className="absolute inset-0 dot-pattern opacity-[0.05]" />
          <div className="relative flex flex-col items-center">
            <ImageIcon className="w-12 h-12 text-orange-500/40 mb-3" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-600">
              vector illustration
            </span>
          </div>
        </div>
      );
    default:
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-teal-950/60 via-[#121212] to-zinc-900 flex items-center justify-center p-6 text-zinc-700">
          <div className="absolute inset-0 dot-pattern opacity-[0.05]" />
          <div className="relative flex flex-col items-center">
            <Layers className="w-12 h-12 text-teal-500/40 mb-3" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-600">
              sandbox compile
            </span>
          </div>
        </div>
      );
  }
}

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeTab === "All") return true;
    return project.category === activeTab;
  });

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 overflow-hidden border-b border-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section copy layout */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono tracking-[0.25em] text-blue-500 uppercase font-semibold"
          >
            FEATURED WORK
          </motion.span>
          
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-4 mb-6 text-gradient"
          >
            Projects I&apos;ve Built
          </motion.h3>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed"
          >
            A curated collection of my best frontend modules, vector layout interfaces, and creative storytelling assets — designed meticulously with detailed precision.
          </motion.p>
        </div>

        {/* Filter Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-1.5 mb-16 max-w-xl mx-auto"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-2.5 rounded-full text-xs font-mono tracking-wider uppercase transition-colors duration-200 cursor-pointer ${
                  isActive ? "text-white font-medium" : "text-zinc-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectTabIndicator"
                    className="absolute inset-0 bg-zinc-900 border border-zinc-800 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Projects Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  key={project.id}
                  className="relative group rounded-2xl overflow-hidden glass-card border border-zinc-850 bg-zinc-950/30 flex flex-col hover:border-zinc-700/60 transition-all duration-300 interactive-hover"
                >
                  {/* Card Thumbnail Box */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                    {getProjectPlaceholderVisual(project)}
                    
                    {/* Hover visual masks and links overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-3 bg-zinc-900 text-zinc-300 hover:text-white rounded-xl border border-zinc-800 hover:border-zinc-650 transition-all shadow-xl hover:scale-105"
                          title="Open Code GitHub"
                        >
                          <Github className="w-5 h-5" />
                        </a>
                      )}
                      
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-3 bg-zinc-900 text-zinc-300 hover:text-white rounded-xl border border-zinc-800 hover:border-zinc-650 transition-all shadow-xl hover:scale-105"
                          title="Live Preview"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>

                    {/* Left Category floating Badge on top of image */}
                    <span className="absolute top-4 left-4 z-10 px-2.5 py-1 bg-zinc-950/80 backdrop-blur-md border border-zinc-800 rounded-lg text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                      {project.category}
                    </span>
                  </div>

                  {/* Description Box */}
                  <div className="p-6 flex flex-col flex-1">
                    <h4 className="text-lg font-bold tracking-tight text-white mb-2 group-hover:text-blue-400 transition-colors duration-200">
                      {project.title}
                    </h4>

                    <p className="text-zinc-400 text-sm font-light leading-relaxed mb-6 flex-1">
                      {project.description}
                    </p>

                    {/* Tech tag lists */}
                    <div className="flex flex-wrap gap-1.5 select-none">
                      {project.tech.map((tag, tagIdx) => (
                        <span
                          key={tagIdx}
                          className="px-2 py-0.5 bg-zinc-900/60 border border-zinc-850 rounded text-[9px] font-mono tracking-wider uppercase text-zinc-500"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
