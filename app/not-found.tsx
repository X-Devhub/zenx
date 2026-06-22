"use client";

import React from "react";
import { ArrowLeft, RefreshCw } from "lucide-react";

export default function NotFound() {
  const handleBackToHome = () => {
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-100 flex flex-col items-center justify-center relative p-6">
      
      {/* Background visual dot maps */}
      <div className="absolute inset-0 dot-pattern opacity-[0.05]" />
      <div className="noise-overlay" />
      
      {/* Ambient background glow */}
      <div className="absolute w-[25rem] h-[25rem] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Decorative coordinate line frames */}
      <div className="absolute inset-8 border border-zinc-950 rounded-3xl pointer-events-none" />

      <div className="relative text-center flex flex-col items-center max-w-md">
        
        {/* Monogram header badge */}
        <div className="w-16 h-16 rounded-2xl bg-zinc-950 border border-zinc-850 flex items-center justify-center mb-8 shadow-2xl">
          <span className="text-xl font-bold tracking-tighter text-white">ZX</span>
        </div>

        {/* Big Code title */}
        <h1 className="text-8xl font-black font-mono tracking-tighter text-zinc-800 mb-2">
          404
        </h1>

        <span className="text-[10px] font-mono tracking-[0.3em] text-blue-500 uppercase font-semibold mb-6">
          System Address Not Found
        </span>

        {/* Narrative Copy */}
        <h2 className="text-xl font-bold tracking-tight text-white mb-3">
          Lost in Digital Coordinates
        </h2>
        
        <p className="text-zinc-500 text-xs sm:text-sm mb-10 leading-relaxed font-light">
          The file or route directory you are trying to lookup does not exist or represents a classified system node. Let&apos;s redirect you back.
        </p>

        {/* Actions Button */}
        <button
          onClick={handleBackToHome}
          className="group inline-flex items-center gap-2 px-6 py-3 bg-white text-zinc-950 hover:bg-neutral-200 font-mono text-xs tracking-wider uppercase rounded-xl transition-all duration-300 shadow-xl hover:shadow-white/5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Return Home
        </button>

      </div>
    </div>
  );
}
