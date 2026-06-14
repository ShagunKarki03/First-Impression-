"use client";

import type { AnalysisResult } from "@/lib/types";
import { InsightCard } from "./InsightCard";

interface ResultsGridProps {
  result: AnalysisResult;
  onTryAgain: () => void;
}

export function ResultsGrid({ result, onTryAgain }: ResultsGridProps) {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
          Your First Impression
        </p>
        <h2 className="text-2xl font-bold leading-tight sm:text-3xl">{result.summary}</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {result.insights.map((insight, index) => (
          <InsightCard key={insight.id} insight={insight} index={index} />
        ))}
      </div>

      <div className="flex justify-center pt-4">
        <button
          type="button"
          onClick={onTryAgain}
          className="rounded-xl px-6 py-3 text-sm font-medium text-muted ring-1 ring-card-border transition-colors hover:bg-card hover:text-foreground"
        >
          Try again with someone else
        </button>
      </div>
    </div>
  );
}
