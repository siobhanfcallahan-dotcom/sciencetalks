import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
          <h1 className="text-3xl font-bold text-indigo-deep dark:text-white mb-6">
            About ScienceTalks
          </h1>

          <div className="space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <p className="text-base">
              ScienceTalks is a scientific research assistant that evaluates health
              and wellness claims using peer-reviewed evidence. Our goal is to help
              you make informed decisions by cutting through hype and showing you
              what the research actually says.
            </p>

            <h2 className="text-xl font-semibold text-slate-800 dark:text-white pt-4">
              How We Evaluate Claims
            </h2>
            <p>
              When you ask about a specific practice, supplement, diet, therapy, or
              lifestyle change, we:
            </p>
            <ol className="list-decimal list-inside space-y-2 pl-2">
              <li>
                Search for peer-reviewed clinical studies, meta-analyses, and
                systematic reviews on the topic
              </li>
              <li>
                Summarize what the evidence actually says — including strength of
                evidence (strong, moderate, weak, or none)
              </li>
              <li>
                Note key study details: sample sizes, study type (RCT,
                observational, animal-only), and important caveats (industry-funded,
                small sample, short duration)
              </li>
              <li>
                Give a clear bottom-line verdict: well-supported, promising but
                inconclusive, or not supported by evidence
              </li>
              <li>Flag any known risks, side effects, or interactions</li>
            </ol>

            <h2 className="text-xl font-semibold text-slate-800 dark:text-white pt-4">
              Evidence Hierarchy
            </h2>
            <p>Not all studies are created equal. We prioritize evidence based on quality:</p>
            <div className="space-y-3 mt-3">
              {[
                { tier: "Tier 1", label: "Meta-Analyses & Systematic Reviews", desc: "Pool data from multiple studies — the highest quality evidence", color: "bg-tier-gold" },
                { tier: "Tier 2", label: "Randomized Controlled Trials (RCTs)", desc: "Gold standard of individual studies — participants randomly assigned to treatment or control", color: "bg-tier-emerald" },
                { tier: "Tier 3", label: "Cohort & Observational Studies", desc: "Track groups over time but can't prove causation", color: "bg-tier-blue" },
                { tier: "Tier 4", label: "Case-Control Studies", desc: "Compare people with a condition to those without — retrospective", color: "bg-tier-purple" },
                { tier: "Tier 5", label: "Expert Opinion & Case Reports", desc: "Lowest evidence tier — individual observations or professional consensus", color: "bg-tier-gray" },
              ].map((item) => (
                <div key={item.tier} className="flex items-start gap-3">
                  <span className={`mt-0.5 inline-block h-3 w-3 rounded-full ${item.color} flex-shrink-0`} />
                  <div>
                    <span className="font-semibold text-slate-800 dark:text-white">{item.tier}: {item.label}</span>
                    <p className="text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-xl font-semibold text-slate-800 dark:text-white pt-4">
              Our Principles
            </h2>
            <ul className="list-disc list-inside space-y-2 pl-2">
              <li>
                <strong>Honesty first:</strong> We clearly distinguish between
                &ldquo;no evidence it works&rdquo; and &ldquo;evidence it doesn&apos;t work&rdquo;
              </li>
              <li>
                <strong>No hype, no dismissal:</strong> We report what the science
                shows, not what we want it to show
              </li>
              <li>
                <strong>Transparency:</strong> Every claim links to its source
                studies. You can always verify
              </li>
              <li>
                <strong>Acknowledge uncertainty:</strong> When evidence is mixed or
                lacking, we say so clearly
              </li>
            </ul>

            <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900/50 dark:bg-amber-950/20">
              <h3 className="text-base font-semibold text-amber-800 dark:text-amber-300 mb-2">
                Important Disclaimer
              </h3>
              <p className="text-amber-700 dark:text-amber-400">
                ScienceTalks provides evidence-based information for educational
                purposes only. It does not constitute medical advice. Always consult
                a qualified healthcare professional before making changes to your
                health regimen, starting supplements, or modifying medications.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
