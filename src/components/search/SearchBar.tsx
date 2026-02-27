"use client";

import { useState, useRef, useEffect } from "react";
import { SuggestedQuestion } from "@/types";

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
  suggestions: SuggestedQuestion[];
}

export default function SearchBar({ onSearch, isLoading, suggestions }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (text: string) => {
    setQuery(text);
    onSearch(text);
    setShowSuggestions(false);
  };

  const filteredSuggestions = query.length > 0
    ? suggestions.filter((s) =>
        s.text.toLowerCase().includes(query.toLowerCase())
      )
    : suggestions;

  return (
    <div ref={wrapperRef} className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Ask a health or wellness question..."
            className="w-full rounded-2xl border-2 border-slate-200 bg-white py-4 pl-12 pr-28 text-base text-slate-800 placeholder-slate-400 shadow-sm transition-all focus:border-teal-bright focus:outline-none focus:ring-4 focus:ring-teal-bright/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500 dark:focus:border-teal-bright dark:focus:ring-teal-bright/20"
            aria-label="Search health and wellness topics"
          />
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-indigo-deep px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-deep/90 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-teal-bright dark:hover:bg-teal-bright/90"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Analyzing
              </span>
            ) : (
              "Evaluate"
            )}
          </button>
        </div>
      </form>

      {showSuggestions && filteredSuggestions.length > 0 && !isLoading && (
        <div className="absolute top-full left-0 right-0 mt-2 rounded-xl border border-slate-200 bg-white shadow-lg z-50 overflow-hidden dark:border-slate-700 dark:bg-slate-800">
          <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Try asking
          </div>
          {filteredSuggestions.slice(0, 6).map((suggestion, i) => (
            <button
              key={i}
              onClick={() => handleSuggestionClick(suggestion.text)}
              className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 transition-colors dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <span className="text-teal-bright mr-2">?</span>
              {suggestion.text}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
