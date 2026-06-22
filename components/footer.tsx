"use client";

import React from "react";
import { PERSONAL_INFO } from "@/lib/constants";
import { Github, Linkedin, Twitter, Youtube, Heart } from "lucide-react";

export default function Footer() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const targetPosition = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: targetPosition, behavior: "smooth" });
    }
  };

  return (
    <footer id="site-footer" className="bg-[#0A0A0A] border-t border-zinc-950 py-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col items-center text-center">
          
          {/* Row 1 — Monogram + Links */}
          <div className="mb-8">
            <a
              href="#hero"
              onClick={(e) => handleScrollTo(e, "hero")}
              className="inline-flex items-center gap-2 group mb-6 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-zinc-950 border border-zinc-850 flex items-center justify-center transition-all group-hover:border-blue-500/40">
                <span className="text-sm font-bold tracking-tighter text-white">ZX</span>
              </div>
              <span className="text-xs font-mono tracking-[0.2em] text-zinc-400 group-hover:text-white uppercase transition-colors">
                zenx
              </span>
            </a>

            <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <a
                href="#about"
                onClick={(e) => handleScrollTo(e, "about")}
                className="text-[11px] font-mono tracking-wider uppercase text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                About
              </a>
              <a
                href="#skills"
                onClick={(e) => handleScrollTo(e, "skills")}
                className="text-[11px] font-mono tracking-wider uppercase text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                Skills
              </a>
              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, "projects")}
                className="text-[11px] font-mono tracking-wider uppercase text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                Projects
              </a>
              <a
                href="#experience"
                onClick={(e) => handleScrollTo(e, "experience")}
                className="text-[11px] font-mono tracking-wider uppercase text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                Experience
              </a>
              <a
                href="#education"
                onClick={(e) => handleScrollTo(e, "education")}
                className="text-[11px] font-mono tracking-wider uppercase text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                Education
              </a>

            </nav>
          </div>

          {/* Row 2 — Social Icons */}
          <div className="flex items-center gap-6 mb-8 pt-6 border-t border-zinc-900/60 w-full max-w-md justify-center">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.twitter}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
              aria-label="Twitter/X"
            >
              <Twitter className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.youtube}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>

          {/* Row 3 — Copyright block */}
          <div className="space-y-2">
            <p className="text-xs text-zinc-500 font-light flex items-center justify-center gap-1">
              <span>© 2025 ZenX. Designed & Built with</span>
              <Heart className="w-3 h-3 text-red-500 fill-red-500 scale-95" />
              <span>in Nepal.</span>
            </p>
            
            <p className="text-[10px] text-zinc-600 font-mono tracking-wider uppercase">
              Crafted using Next.js · Tailwind CSS · Framer Motion
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
}
