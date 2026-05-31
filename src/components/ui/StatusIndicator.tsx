"use client";
import React from "react";

interface StatusIndicatorProps {
  status: "active" | "idle" | "processing" | "error" | "offline";
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

const statusColors = {
  active: { bg: "bg-emerald-500", glow: "shadow-[0_0_10px_rgba(16,185,129,0.6)]", ring: "ring-emerald-500/30" },
  idle: { bg: "bg-amber-400", glow: "shadow-[0_0_10px_rgba(251,191,36,0.6)]", ring: "ring-amber-400/30" },
  processing: { bg: "bg-blue-500", glow: "shadow-[0_0_10px_rgba(59,130,246,0.6)]", ring: "ring-blue-500/30" },
  error: { bg: "bg-red-500", glow: "shadow-[0_0_10px_rgba(239,68,68,0.6)]", ring: "ring-red-500/30" },
  offline: { bg: "bg-slate-500", glow: "", ring: "ring-slate-500/30" },
};

const sizes = {
  sm: "w-2 h-2",
  md: "w-3 h-3",
  lg: "w-4 h-4",
};

export function StatusIndicator({
  status,
  size = "md",
  label,
  className = "",
}: StatusIndicatorProps) {
  const colors = statusColors[status];
  const sizeClass = sizes[size];

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="relative flex">
        {(status === "active" || status === "processing") && (
          <span
            className={`absolute inset-0 rounded-full ${colors.bg} animate-ping opacity-50`}
          />
        )}
        <span
          className={`relative rounded-full ${sizeClass} ${colors.bg} ${colors.glow} ring-2 ${colors.ring}`}
        />
      </span>
      {label && (
        <span className="text-sm text-slate-300 capitalize">{label || status}</span>
      )}
    </span>
  );
}
