"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  // Position trackers
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring animations for trailing lag
  const springConfig = { damping: 40, stiffness: 350, mass: 0.5 };
  const trailX = useSpring(cursorX, springConfig);
  const trailY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const handleMount = setTimeout(() => {
      setMounted(true);
    }, 0);

    const onMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (isHidden) setIsHidden(false);
    };

    const onMouseLeave = () => {
      setIsHidden(true);
    };

    const handleHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest(".interactive-hover")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mouseover", handleHoverStart);

    return () => {
      clearTimeout(handleMount);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mouseover", handleHoverStart);
    };
  }, [cursorX, cursorY, isHidden]);

  if (!mounted || isHidden) return null;

  return (
    <>
      {/* Outer Pointer Ring with Spring Trail */}
      <motion.div
        id="cursor-ring"
        style={{
          x: trailX,
          y: trailY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovered ? 56 : 28,
          height: isHovered ? 56 : 28,
          borderColor: isHovered ? "rgba(59, 130, 246, 0.8)" : "rgba(255, 255, 255, 0.2)",
          backgroundColor: isHovered ? "rgba(59, 130, 246, 0.05)" : "rgba(255, 255, 255, 0)",
        }}
        transition={{ type: "tween", ease: "circOut", duration: 0.2 }}
        className="fixed top-0 left-0 border rounded-full pointer-events-none z-[9999] hidden md:block"
      />

      {/* Inner Pinpoint Dot */}
      <motion.div
        id="cursor-dot"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovered ? 1.5 : 1,
          backgroundColor: isHovered ? "#3B82F6" : "#FFFFFF",
        }}
        transition={{ type: "tween", ease: "circOut", duration: 0.15 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[9999] hidden md:block"
      />
    </>
  );
}
