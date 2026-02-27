import { RiskInfo } from "@/types";

interface RisksListProps {
  risks: RiskInfo[];
}

const severityStyles: Record<string, string> = {
  mild: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  moderate: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
  serious: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
};

export default function RisksList({ risks }: RisksListProps) {
  if (risks.length === 0) return null;

  return (
    <div className="rounded-lg border border-red-200 bg-red-50/50 p-4 dark:border-red-900/50 dark:bg-red-950/20">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-red-800 dark:text-red-300 mb-3">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        Known Risks &amp; Side Effects
      </h3>
      <div className="space-y-2">
        {risks.map((risk, i) => (
          <div key={i} className="flex items-start gap-2">
            <span className={`mt-0.5 inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${severityStyles[risk.severity]}`}>
              {risk.severity}
            </span>
            <div className="text-sm text-slate-700 dark:text-slate-300">
              <span>{risk.description}</span>
              <span className="ml-1 text-xs text-slate-500">({risk.frequency})</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
