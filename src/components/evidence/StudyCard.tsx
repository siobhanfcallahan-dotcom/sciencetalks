import { Study, StudyType, EvidenceTier } from "@/types";

const studyTypeLabels: Record<StudyType, string> = {
  "meta-analysis": "Meta-Analysis",
  "systematic-review": "Systematic Review",
  "rct": "Randomized Controlled Trial",
  "cohort": "Cohort Study",
  "observational": "Observational Study",
  "case-control": "Case-Control Study",
  "animal": "Animal Study",
  "in-vitro": "In Vitro Study",
  "expert-opinion": "Expert Opinion",
};

const studyTypeTier: Record<StudyType, EvidenceTier> = {
  "meta-analysis": 1,
  "systematic-review": 1,
  "rct": 2,
  "cohort": 3,
  "observational": 3,
  "case-control": 4,
  "animal": 5,
  "in-vitro": 5,
  "expert-opinion": 5,
};

const tierColors: Record<EvidenceTier, string> = {
  1: "bg-tier-gold/10 text-tier-gold border-tier-gold/30",
  2: "bg-tier-emerald/10 text-tier-emerald border-tier-emerald/30",
  3: "bg-tier-blue/10 text-tier-blue border-tier-blue/30",
  4: "bg-tier-purple/10 text-tier-purple border-tier-purple/30",
  5: "bg-tier-gray/10 text-tier-gray border-tier-gray/30",
};

interface StudyCardProps {
  study: Study;
}

export default function StudyCard({ study }: StudyCardProps) {
  const tier = studyTypeTier[study.studyType];

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-800">
      <div className="flex flex-wrap items-start gap-2 mb-3">
        <span
          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold ${tierColors[tier]}`}
        >
          Tier {tier} &middot; {studyTypeLabels[study.studyType]}
        </span>
        {study.isIndustryFunded && (
          <span className="inline-flex items-center rounded-full bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
            Industry Funded
          </span>
        )}
      </div>

      <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-snug">
        {study.title}
      </h4>

      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        {study.authors} &middot; <span className="italic">{study.journal}</span> ({study.year})
      </p>

      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        {study.keyFindings}
      </p>

      <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {study.sampleSize.toLocaleString()} participants
        </span>
        <span className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {study.duration}
        </span>
        {study.doi && (
          <a
            href={`https://doi.org/${study.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-teal-bright hover:underline"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            DOI
          </a>
        )}
      </div>
    </div>
  );
}
