"use client";

import { EvidenceStrength } from "@/types";

interface ConfidenceMeterProps {
  score: number;
  strength: EvidenceStrength;
  size?: "sm" | "md" | "lg";
}

const strengthColors: Record<EvidenceStrength, { bar: string; text: string; bg: string }> = {
  strong: { bar: "bg-confidence-high", text: "text-confidence-high", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  moderate: { bar: "bg-confidence-moderate", text: "text-confidence-moderate", bg: "bg-amber-50 dark:bg-amber-950/30" },
  weak: { bar: "bg-confidence-low", text: "text-confidence-low", bg: "bg-red-50 dark:bg-red-950/30" },
  none: { bar: "bg-confidence-insufficient", text: "text-confidence-insufficient", bg: "bg-slate-50 dark:bg-slate-800" },
  insufficient: { bar: "bg-confidence-insufficient", text: "text-confidence-insufficient", bg: "bg-slate-50 dark:bg-slate-800" },
};

const strengthLabels: Record<EvidenceStrength, string> = {
  strong: "Strong Evidence",
  moderate: "Moderate Evidence",
  weak: "Weak Evidence",
  none: "No Evidence",
  insufficient: "Insufficient Data",
};

export default function ConfidenceMeter({ score, strength, size = "md" }: ConfidenceMeterProps) {
  const colors = strengthColors[strength];
  const label = strengthLabels[strength];
  const heights = { sm: "h-2", md: "h-3", lg: "h-4" };
  const textSizes = { sm: "text-xs", md: "text-sm", lg: "text-base" };

  return (
    <div className={`rounded-lg p-3 ${colors.bg}`}>
      <div className="flex items-center justify-between mb-2">
        <span className={`font-semibold ${textSizes[size]} ${colors.text}`}>
          {label}
        </span>
        <span className={`font-mono font-bold ${textSizes[size]} ${colors.text}`}>
          {score}%
        </span>
      </div>
      <div className={`w-full rounded-full bg-slate-200 dark:bg-slate-700 ${heights[size]}`}>
        <div
          className={`${heights[size]} rounded-full ${colors.bar} transition-all duration-1000 ease-out`}
          style={{ width: `${score}%` }}
          role="progressbar"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${label}: ${score}%`}
        />
      </div>
    </div>
  );
}
