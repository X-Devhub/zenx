"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 bg-[#0A0A0A] z-[9999] flex flex-col items-center justify-center cursor-none"
        >
          {/* Subtle background grids inside the loader container */}
          <div className="absolute inset-0 dot-pattern opacity-[0.05]" />

          <div className="relative flex flex-col items-center">
            {/* Elegant glowing background element */}
            <div className="absolute w-40 h-40 bg-blue-500/10 blur-3xl rounded-full" />

            {/* Monogram Brand Mark */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-center"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-zinc-900 to-black border border-zinc-800/80 flex items-center justify-center shadow-2xl">
                <span className="text-3xl font-bold tracking-tighter bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                  ZX
                </span>
              </div>
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500/20 to-indigo-500/20 blur-xl opacity-70 animate-pulse" />
            </motion.div>

            {/* Display status details */}
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-6 flex flex-col items-center gap-1.5"
            >
              <span className="text-xs font-mono tracking-[0.25em] text-zinc-500 uppercase">
                Developing Identity
              </span>
              <div className="w-24 h-0.5 bg-zinc-800 rounded-full overflow-hidden mt-1">
                <motion.div
                  initial={{ left: "-100%" }}
                  animate={{ left: "100%" }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.2,
                    ease: "easeInOut",
                  }}
                  className="relative h-full w-12 bg-blue-500 rounded-full"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
