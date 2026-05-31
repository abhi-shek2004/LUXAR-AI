"use client";
import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

interface GlassPanelProps extends HTMLMotionProps<"div"> {
  depth?: 1 | 2 | 3;
  glow?: "neural" | "plasma" | "energy" | "quantum" | "none";
  animated?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function GlassPanel({
  depth = 2,
  glow = "none",
  animated = false,
  children,
  className = "",
  ...props
}: GlassPanelProps) {
  const depthStyles = {
    1: "glass-depth-1",
    2: "glass-depth-2",
    3: "glass-depth-3",
  };

  const glowStyles = {
    neural: "glow-neural",
    plasma: "glow-plasma",
    energy: "glow-energy",
    quantum: "glow-quantum",
    none: "",
  };

  return (
    <motion.div
      className={`rounded-2xl ${depthStyles[depth]} ${glowStyles[glow]} ${className}`}
      initial={animated ? { opacity: 0, y: 20 } : undefined}
      whileInView={animated ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
