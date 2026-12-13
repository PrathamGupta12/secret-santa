import React from "react";
import type { DrawStats } from "@/data/eventData";

interface DrawProgressBadgeProps {
  stats: DrawStats;
  compact?: boolean;
}

export function DrawProgressBadge({
  stats,
  compact = false,
}: DrawProgressBadgeProps) {
  const pct =
    stats.total > 0 ? Math.round((stats.drawn / stats.total) * 100) : 0;

  return (
    <div
      className={`inline-flex flex-col gap-1.5 rounded-2xl border border-emerald-200 bg-emerald-50/75 px-3.5 py-2 text-xs ${
        compact ? "w-full" : ""
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
          <span className="h-2 w-2 rounded-full bg-emerald-600" />
          <span className="tabular-nums">
            {stats.drawn} / {stats.total} Drawn
          </span>
        </span>
        <span className="rounded-full border border-red-200 bg-white px-2 py-0.5 text-[11px] font-bold text-red-700 tabular-nums">
          {stats.remaining === 0
            ? "All Drawn!"
            : `${stats.remaining} Remaining`}
        </span>
      </div>

      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-white/90 ring-1 ring-emerald-200/70"
        role="progressbar"
        aria-valuenow={stats.drawn}
        aria-valuemin={0}
        aria-valuemax={stats.total}
        aria-label={`${stats.drawn} of ${stats.total} students have drawn`}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-800 to-red-700 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
