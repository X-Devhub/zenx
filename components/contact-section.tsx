"use client";

import React from "react";
import { motion } from "motion/react";
import { PERSONAL_INFO } from "@/lib/constants";
import { Mail, MapPin, Clock, ArrowUpRight, Github, Linkedin, Twitter, Youtube } from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 overflow-hidden border-b border-zinc-900"
    >
      {/* Background blurs */}
      <div className="absolute top-[25%] left-[10%] w-[35rem] h-[35rem] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[10%] w-[32rem] h-[32rem] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header section labeling */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono tracking-[0.25em] text-blue-500 uppercase font-semibold"
          >
            GET IN TOUCH
          </motion.span>
          
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-4 mb-4 text-gradient"
          >
            Let&apos;s Build Something Together
          </motion.h3>
        </div>

        {/* Dual Layout columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 max-w-6xl mx-auto">
          
          {/* Left Column (Contact credentials & channels maps) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="flex flex-col items-start">
              
              <h4 className="text-xl font-bold tracking-tight text-white mb-4">
                Have a project in mind?
              </h4>
              
              <p className="text-zinc-400 text-sm font-light leading-relaxed mb-8 max-w-md">
                Whether you need a frontend developer for your next web project, a UI designer to craft your product&apos;s interface, or a video editor to bring your story to life — I&apos;m here. I&apos;m open to freelance work, internships, and long-term collaborations.
              </p>

              {/* Status channels row */}
              <div className="space-y-4 w-full">
                
                <div className="flex items-center gap-4 p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-zinc-900/60 flex items-center justify-center text-blue-400 border border-zinc-850">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-0.5">
                      Email address
                    </span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=Portfolio%20Inquiry`}
                      className="text-sm font-medium text-zinc-200 hover:text-white transition-colors cursor-pointer"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-zinc-900/60 flex items-center justify-center text-blue-400 border border-zinc-850">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-0.5">
                      Location Headquarters
                    </span>
                    <span className="text-sm font-medium text-zinc-200">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-zinc-900/60 flex items-center justify-center text-emerald-400 border border-zinc-850">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-0.5">
                      Availability feedback
                    </span>
                    <span className="text-sm font-medium text-zinc-200 flex items-center gap-1.5">
                      {PERSONAL_INFO.responseTime}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Social channels card footer */}
            <div className="mt-12 pt-8 border-t border-zinc-900">
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-4">
                Connect channels
              </span>

              <div className="flex items-center gap-4">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white rounded-xl transition-all hover:neon-glow"
                  aria-label="GitHub Link"
                >
                  <Github className="w-5 h-5" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white rounded-xl transition-all hover:neon-glow"
                  aria-label="LinkedIn Link"
                >
                  <Linkedin className="w-5 h-5" />
                </a>

                <a
                  href={PERSONAL_INFO.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white rounded-xl transition-all hover:neon-glow"
                  aria-label="Twitter Link"
                >
                  <Twitter className="w-5 h-5" />
                </a>

                <a
                  href={PERSONAL_INFO.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white rounded-xl transition-all hover:neon-glow"
                  aria-label="YouTube Link"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column (Contact CTA Card) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="glass-card rounded-2xl p-8 md:p-10 bg-zinc-950/40 border border-zinc-850 relative overflow-hidden group hover:border-zinc-800 transition-all">
              
              {/* Subtle background gradient overlay inside card */}
              <div className="absolute top-0 right-0 w-[20rem] h-[20rem] bg-gradient-to-br from-blue-500/10 to-indigo-500/0 rounded-full blur-[80px] pointer-events-none group-hover:from-blue-500/15 transition-all duration-500" />
              
              <div className="relative z-10 space-y-6">
                
                <div className="inline-flex p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <Mail className="w-6 h-6" />
                </div>
                
                <div className="space-y-3">
                  <h4 className="text-2xl font-bold tracking-tight text-white">
                    Start a Direct Discussion
                  </h4>
                  <p className="text-zinc-400 text-sm font-light leading-relaxed">
                    Skip the complex web forms. Send me an email directly using your preferred default mail application — I&apos;m ready to discuss new opportunities, technical briefs, creative designs, or general inquiries.
                  </p>
                </div>

                <div className="pt-4">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}?subject=Portfolio%20Inquiry`}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-neutral-200 text-zinc-950 font-mono text-xs tracking-wider uppercase rounded-xl transition-all duration-300 font-semibold shadow-xl hover:shadow-white/5 cursor-pointer"
                  >
                    Contact Me
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>

                <div className="pt-6 border-t border-zinc-900 flex items-center gap-2 text-[11px] font-mono text-zinc-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Responsive inbox connection established</span>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
