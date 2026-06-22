"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/constants";

const NAV_LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" }
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Scroll event listeners
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section intersection detection
      const scrollPosition = window.scrollY + 160;

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      const offset = 80; // height of fixed header
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <header
        id="site-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "glass-nav py-3"
            : "bg-transparent py-5 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            
            {/* Logo */}
            <a
              id="nav-logo"
              href="#hero"
              onClick={(e) => handleLinkClick(e, "hero")}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 flex items-center justify-center transition-all duration-300 group-hover:border-blue-500/50 group-hover:neon-glow">
                <span className="text-lg font-bold tracking-tighter bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                  {PERSONAL_INFO.shortName}
                </span>
              </div>
              <span className="text-sm font-mono tracking-widest text-zinc-400 uppercase hidden sm:block group-hover:text-white transition-colors duration-200">
                zenx
              </span>
            </a>

            {/* Desktop Nav Links */}
            <nav id="desktop-nav" className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`relative px-4 py-2 text-xs font-mono tracking-wider uppercase transition-colors duration-200 cursor-pointer ${
                      isActive ? "text-white font-medium" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute inset-0 bg-zinc-900/80 border border-zinc-800/60 rounded-full -z-10"
                        transition={{ duration: 0.3 }}
                      />
                    )}
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Desktop Action Key */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                id="cta-hire-me"
                href="#contact"
                onClick={(e) => handleLinkClick(e, "contact")}
                className="group flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white text-xs font-mono tracking-wider uppercase rounded-full transition-all duration-300 border border-blue-500/20 hover:neon-glow"
              >
                Contact Me
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Mobile Toggle Trigger */}
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-zinc-400 hover:text-white hover:bg-zinc-900/60 rounded-xl border border-transparent hover:border-zinc-850 transition-all cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-20 bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-800/50 z-40 lg:hidden px-6 py-8 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2">
              <span className="text-xs font-mono tracking-wider text-zinc-500 uppercase px-3">
                Navigation
              </span>
              <nav className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => handleLinkClick(e, link.id)}
                      className={`flex items-center justify-between px-3 py-3 rounded-xl text-sm font-mono tracking-wider uppercase transition-all ${
                        isActive
                          ? "bg-zinc-900 text-blue-400 border border-zinc-800/60"
                          : "text-zinc-400 hover:text-white hover:bg-zinc-900/30"
                      }`}
                    >
                      {link.label}
                      {isActive && <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="pt-2 border-t border-zinc-900 flex flex-col gap-3">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "contact")}
                className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono tracking-wider uppercase rounded-xl transition-colors font-medium text-center"
              >
                Contact Me
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
