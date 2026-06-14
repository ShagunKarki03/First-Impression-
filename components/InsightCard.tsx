"use client";

import type { InsightCard as InsightCardType } from "@/lib/types";

interface InsightCardProps {
  insight: InsightCardType;
  index: number;
}

export function InsightCard({ insight, index }: InsightCardProps) {
  return (
    <article
      className="animate-fade-up rounded-2xl bg-card p-5 ring-1 ring-card-border"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="mb-3 flex items-center gap-2">
        <span className="text-2xl" aria-hidden>
          {insight.icon}
        </span>
        <h3 className="text-sm font-medium uppercase tracking-wide text-muted">
          {insight.title}
        </h3>
      </div>
      <p className="mb-2 text-lg font-semibold leading-snug">{insight.answer}</p>
      <p className="text-sm leading-relaxed text-muted">{insight.explanation}</p>
    </article>
  );
}
