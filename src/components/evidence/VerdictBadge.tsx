import { Verdict } from "@/types";

interface VerdictBadgeProps {
  verdict: Verdict;
  size?: "sm" | "md" | "lg";
}

const verdictConfig: Record<Verdict, { label: string; color: string; icon: string }> = {
  "well-supported": {
    label: "Well-Supported by Evidence",
    color: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-800",
    icon: "check-circle",
  },
  "promising-inconclusive": {
    label: "Promising but Inconclusive",
    color: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-800",
    icon: "alert-circle",
  },
  "not-supported": {
    label: "Not Supported by Evidence",
    color: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/40 dark:text-red-300 dark:border-red-800",
    icon: "x-circle",
  },
  "mixed-evidence": {
    label: "Mixed Evidence",
    color: "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/40 dark:text-purple-300 dark:border-purple-800",
    icon: "help-circle",
  },
  "insufficient-evidence": {
    label: "Insufficient Evidence",
    color: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
    icon: "minus-circle",
  },
};

const icons: Record<string, React.ReactNode> = {
  "check-circle": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  "alert-circle": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  "x-circle": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  "help-circle": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  "minus-circle": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
};

export default function VerdictBadge({ verdict, size = "md" }: VerdictBadgeProps) {
  const config = verdictConfig[verdict];
  const textSizes = { sm: "text-xs", md: "text-sm", lg: "text-base" };
  const paddings = { sm: "px-2 py-1", md: "px-3 py-1.5", lg: "px-4 py-2" };

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${config.color} ${textSizes[size]} ${paddings[size]}`}
    >
      {icons[config.icon]}
      {config.label}
    </div>
  );
}
