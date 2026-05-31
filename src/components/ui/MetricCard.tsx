"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { formatNumber } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: number;
  unit?: string;
  icon?: React.ReactNode;
  change?: number;
  trend?: "up" | "down" | "stable";
  className?: string;
  delay?: number;
}

export function MetricCard({
  label,
  value,
  unit = "",
  icon,
  change,
  trend,
  className = "",
  delay = 0,
}: MetricCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const startTime = Date.now();
    const startDelay = delay;

    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime - startDelay;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out expo
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setDisplayValue(Math.floor(value * eased));

        if (progress >= 1) clearInterval(interval);
      }, 16);

      return () => clearInterval(interval);
    }, startDelay);

    return () => clearTimeout(timer);
  }, [isInView, value, delay]);

  return (
    <motion.div
      ref={ref}
      className={`glass-depth-2 rounded-2xl p-6 group hover:glow-neural transition-all duration-500 ${className}`}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: delay / 1000, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-sm text-slate-400 font-medium">{label}</span>
        {icon && (
          <span className="text-neural-light opacity-60 group-hover:opacity-100 transition-opacity">
            {icon}
          </span>
        )}
      </div>

      <div className="flex items-baseline gap-1 mb-2">
        <span className="text-3xl font-bold text-white tabular-nums">
          {formatNumber(displayValue)}
        </span>
        {unit && <span className="text-sm text-slate-400">{unit}</span>}
      </div>

      {change !== undefined && trend && (
        <div className="flex items-center gap-1">
          <span
            className={`text-xs font-medium ${
              trend === "up"
                ? "text-emerald-400"
                : trend === "down"
                ? "text-red-400"
                : "text-slate-400"
            }`}
          >
            {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"}{" "}
            {Math.abs(change)}%
          </span>
          <span className="text-xs text-slate-500">vs last period</span>
        </div>
      )}
    </motion.div>
  );
}
