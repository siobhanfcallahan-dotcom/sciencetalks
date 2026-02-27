export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-sm font-semibold text-indigo-deep dark:text-white">
              ScienceTalks
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Evidence-based answers from peer-reviewed research.
            </p>
          </div>
          <div className="text-xs text-slate-400 dark:text-slate-500">
            <p>
              Not medical advice. Always consult a healthcare professional.
            </p>
            <p className="mt-1">
              Sources from PubMed, Cochrane Library, and peer-reviewed journals.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
