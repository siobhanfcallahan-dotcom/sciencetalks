"use client";

import { useState } from "react";
import { EvidenceResult } from "@/types";
import ConfidenceMeter from "./ConfidenceMeter";
import VerdictBadge from "./VerdictBadge";
import StudyCard from "./StudyCard";
import RisksList from "./RisksList";

interface EvidenceReportProps {
  result: EvidenceResult;
}

export default function EvidenceReport({ result }: EvidenceReportProps) {
  const [showAllStudies, setShowAllStudies] = useState(false);
  const displayedStudies = showAllStudies ? result.studies : result.studies.slice(0, 3);

  return (
    <div className="w-full max-w-3xl mx-auto animate-slide-up">
      {/* Header */}
      <div className="mb-6">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-400 mb-2">
          Evidence Report
        </p>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white leading-snug">
          {result.claim}
        </h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Topic: {result.topic} &middot; Last updated: {result.lastUpdated}
        </p>
      </div>

      {/* Verdict & Confidence */}
      <div className="grid gap-4 sm:grid-cols-2 mb-6">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
            Bottom-Line Verdict
          </p>
          <VerdictBadge verdict={result.verdict} size="md" />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
            Strength of Evidence
          </p>
          <ConfidenceMeter
            score={result.confidenceScore}
            strength={result.evidenceStrength}
            size="md"
          />
        </div>
      </div>

      {/* Summary */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 mb-6 dark:border-slate-700 dark:bg-slate-800">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2">
          <svg className="w-4 h-4 text-teal-bright" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          What the Evidence Says
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {result.summary}
        </p>
      </div>

      {/* Bottom Line */}
      <div className="rounded-xl border-2 border-indigo-deep/20 bg-indigo-deep/5 p-5 mb-6 dark:border-teal-bright/20 dark:bg-teal-bright/5">
        <h3 className="text-sm font-semibold text-indigo-deep dark:text-teal-bright mb-2 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Bottom Line
        </h3>
        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
          {result.bottomLine}
        </p>
      </div>

      {/* Caveats */}
      {result.caveats.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 mb-6 dark:border-slate-700 dark:bg-slate-800">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2">
            <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Important Caveats
          </h3>
          <ul className="space-y-2">
            {result.caveats.map((caveat, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-400" />
                {caveat}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Risks */}
      {result.risks.length > 0 && (
        <div className="mb-6">
          <RisksList risks={result.risks} />
        </div>
      )}

      {/* Studies */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
          <svg className="w-4 h-4 text-teal-bright" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          Key Studies ({result.studies.length})
        </h3>
        <div className="space-y-3">
          {displayedStudies.map((study) => (
            <StudyCard key={study.id} study={study} />
          ))}
        </div>
        {result.studies.length > 3 && (
          <button
            onClick={() => setShowAllStudies(!showAllStudies)}
            className="mt-3 text-sm font-medium text-teal-bright hover:underline"
          >
            {showAllStudies
              ? "Show fewer studies"
              : `Show all ${result.studies.length} studies`}
          </button>
        )}
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg bg-slate-50 p-4 text-xs text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
        <p className="font-semibold mb-1">Disclaimer</p>
        <p>
          This analysis is based on currently available peer-reviewed research and is for
          informational purposes only. It does not constitute medical advice. Always consult
          a qualified healthcare professional before making changes to your health regimen.
        </p>
      </div>
    </div>
  );
}
