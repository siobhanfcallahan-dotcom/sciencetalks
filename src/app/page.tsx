"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SearchBar from "@/components/search/SearchBar";
import EvidenceReport from "@/components/evidence/EvidenceReport";
import { EvidenceResult, TopicInfo } from "@/types";
import { suggestedQuestions, topics } from "@/lib/knowledge-base";

const topicIcons: Record<string, React.ReactNode> = {
  capsule: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
    </svg>
  ),
  food: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5m15-3.38a48.474 48.474 0 00-6-.37c-2.032 0-4.034.126-6 .37m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.17c0 .62-.504 1.124-1.125 1.124H4.125A1.125 1.125 0 013 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 016 13.12M12.265 3.11a.375.375 0 11-.53 0L12 2.845l.265.265z" />
    </svg>
  ),
  activity: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  ),
  brain: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
    </svg>
  ),
  moon: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
    </svg>
  ),
  leaf: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 01-1.161.886l-.143.048a1.107 1.107 0 00-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 01-1.652.928l-.679-.906a1.125 1.125 0 00-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 00-8.862 12.872M12.75 3.031a9 9 0 016.69 14.036m0 0l-.177-.529A2.25 2.25 0 0017.128 15H16.5l-.324-.324a1.453 1.453 0 00-2.328.377l-.036.073a1.586 1.586 0 01-.982.816l-.99.282c-.55.157-.894.692-.8 1.259l.032.191a.705.705 0 01-.518.81l-.775.194a9 9 0 01-6.024-5.203" />
    </svg>
  ),
};

function TopicCard({ topic }: { topic: TopicInfo }) {
  return (
    <div className="group flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-center transition-all hover:border-teal-bright/30 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:hover:border-teal-bright/30">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-deep/5 text-indigo-deep transition-colors group-hover:bg-teal-bright/10 group-hover:text-teal-bright dark:bg-slate-700 dark:text-slate-300 dark:group-hover:text-teal-bright">
        {topicIcons[topic.icon]}
      </div>
      <h3 className="text-sm font-semibold text-slate-800 dark:text-white">
        {topic.name}
      </h3>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {topic.description}
      </p>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="w-full max-w-3xl mx-auto space-y-4 animate-pulse-bar">
      <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-700" />
      <div className="h-8 w-3/4 rounded bg-slate-200 dark:bg-slate-700" />
      <div className="h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
      <div className="grid gap-4 sm:grid-cols-2 mt-6">
        <div className="h-32 rounded-xl bg-slate-200 dark:bg-slate-700" />
        <div className="h-32 rounded-xl bg-slate-200 dark:bg-slate-700" />
      </div>
      <div className="h-40 rounded-xl bg-slate-200 dark:bg-slate-700 mt-4" />
      <div className="h-32 rounded-xl bg-slate-200 dark:bg-slate-700" />
      <div className="h-48 rounded-xl bg-slate-200 dark:bg-slate-700" />
    </div>
  );
}

export default function Home() {
  const [result, setResult] = useState<EvidenceResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [noResultMessage, setNoResultMessage] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setError(null);
    setNoResultMessage(null);
    setResult(null);
    setHasSearched(true);

    try {
      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      if (data.result) {
        setResult(data.result);
      } else if (data.message) {
        setNoResultMessage(data.message);
      }
    } catch {
      setError("Failed to connect. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-white to-slate-50/50 dark:border-slate-800 dark:from-slate-900 dark:to-slate-900/50">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-bright/5 via-transparent to-transparent" />
          <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold tracking-tight text-indigo-deep sm:text-4xl lg:text-5xl dark:text-white">
                What does the research
                <span className="block text-teal-bright">actually say?</span>
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-base text-slate-600 dark:text-slate-400 sm:text-lg">
                Ask any health or wellness question. We&apos;ll evaluate the claim
                using peer-reviewed studies, meta-analyses, and systematic reviews.
              </p>
            </div>

            <SearchBar
              onSearch={handleSearch}
              isLoading={isLoading}
              suggestions={suggestedQuestions}
            />

            {/* Quick tags */}
            {!hasSearched && (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
                <span className="text-slate-400">Popular:</span>
                {["Creatine", "Intermittent fasting", "Vitamin D", "Meditation", "Melatonin"].map(
                  (tag) => (
                    <button
                      key={tag}
                      onClick={() => handleSearch(`Does ${tag.toLowerCase()} work?`)}
                      className="rounded-full border border-slate-200 px-3 py-1 text-slate-600 transition-colors hover:border-teal-bright hover:text-teal-bright dark:border-slate-700 dark:text-slate-400 dark:hover:border-teal-bright dark:hover:text-teal-bright"
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        </section>

        {/* Results Section */}
        {hasSearched && (
          <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
            {isLoading && <LoadingSkeleton />}

            {error && (
              <div className="mx-auto max-w-2xl rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900/50 dark:bg-red-950/20">
                <svg className="mx-auto h-8 w-8 text-red-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
              </div>
            )}

            {noResultMessage && (
              <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-800">
                <svg className="mx-auto h-8 w-8 text-slate-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {noResultMessage}
                </p>
              </div>
            )}

            {result && <EvidenceReport result={result} />}
          </section>
        )}

        {/* How It Works & Topics (show when no search yet) */}
        {!hasSearched && (
          <>
            {/* How It Works */}
            <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <h2 className="text-center text-lg font-semibold text-slate-800 dark:text-white mb-8">
                How It Works
              </h2>
              <div className="grid gap-6 sm:grid-cols-3">
                {[
                  {
                    step: "1",
                    title: "Ask a question",
                    desc: "Type any health or wellness claim you want to evaluate — supplements, diets, therapies, or lifestyle changes.",
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                      </svg>
                    ),
                  },
                  {
                    step: "2",
                    title: "We search the research",
                    desc: "Our system searches peer-reviewed clinical studies, meta-analyses, and systematic reviews on the topic.",
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                      </svg>
                    ),
                  },
                  {
                    step: "3",
                    title: "Get an honest verdict",
                    desc: "See what the evidence actually says — with strength of evidence, study details, risks, and a clear bottom line.",
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                      </svg>
                    ),
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="relative rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-bright/10 text-teal-bright">
                      {item.icon}
                    </div>
                    <div className="absolute -top-3 left-4 rounded-full bg-indigo-deep px-2.5 py-0.5 text-xs font-bold text-white dark:bg-teal-bright">
                      Step {item.step}
                    </div>
                    <h3 className="text-base font-semibold text-slate-800 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Research Topics */}
            <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16">
              <h2 className="text-center text-lg font-semibold text-slate-800 dark:text-white mb-8">
                Research Topics
              </h2>
              <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
                {topics.map((topic) => (
                  <TopicCard key={topic.slug} topic={topic} />
                ))}
              </div>
            </section>

            {/* Trust indicators */}
            <section className="border-t border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
                <div className="grid gap-6 sm:grid-cols-4 text-center">
                  {[
                    { value: "12", label: "Topics Covered" },
                    { value: "40+", label: "Studies Referenced" },
                    { value: "100%", label: "Peer-Reviewed Sources" },
                    { value: "0", label: "Sponsored Content" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p className="text-2xl font-bold text-indigo-deep dark:text-teal-bright">
                        {stat.value}
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
