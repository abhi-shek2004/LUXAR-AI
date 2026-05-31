"use client";
import React from "react";
import { motion } from "framer-motion";

interface GradientTextProps {
  children: React.ReactNode;
  gradient?: "neural" | "plasma" | "quantum" | "aurora";
  animate?: boolean;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
}

export function GradientText({
  children,
  gradient = "neural",
  animate = false,
  className = "",
  as: Tag = "span",
}: GradientTextProps) {
  const gradientClass = `gradient-text-${gradient}`;
  const MotionTag = motion.create(Tag);

  return (
    <MotionTag
      className={`${gradientClass} ${animate ? "bg-[length:300%_300%] animate-neural-flow" : ""} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}
