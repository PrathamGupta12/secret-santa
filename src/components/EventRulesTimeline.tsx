"use client";

import React from "react";
import {
  CalendarClock,
  EyeOff,
  IndianRupee,
  Leaf,
  MapPin,
  ShieldCheck,
  StickyNote,
} from "lucide-react";
import { GALA_TIMELINE, GOLDEN_RULES } from "@/data/eventData";

interface EventRulesTimelineProps {
  onOpenRegistration: () => void;
}

const RULE_ICONS = {
  IndianRupee,
  EyeOff,
  Leaf,
  StickyNote,
} as const;

export function EventRulesTimeline({
  onOpenRegistration,
}: EventRulesTimelineProps) {
  return (
    <section
      id="schedule-rules"
      className="scroll-mt-36 border-t border-[#EFE6DD] bg-[#F7F3EB]/65 py-12 sm:py-16 lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Gala Timeline */}
        <div className="mb-14">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EFE6DD] bg-white px-3 py-1 text-xs font-semibold text-[#1B4332]">
                <CalendarClock className="h-3.5 w-3.5 text-[#C1121F]" />
                Christmas 2026 Schedule
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#1B4332] sm:text-3xl">
                Important Secret Santa Dates
              </h2>
              <p className="mt-1 text-sm text-[#5C635E]">
                Drop-off at Block A Atrium &amp; Christmas Reveal at the Main
                Auditorium.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenRegistration}
              className="w-fit rounded-full bg-[#1B4332] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#143326]"
            >
              Register Before Dec 11
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GALA_TIMELINE.map((milestone) => (
              <div
                key={milestone.title}
                className="flex flex-col justify-between rounded-2xl border border-[#EFE6DD] bg-white p-5 transition-shadow hover:shadow-[0_6px_20px_rgba(27,67,50,0.06)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#C1121F]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#C1121F]">
                      {milestone.tag}
                    </span>
                    <span className="text-xs font-semibold tabular-nums text-[#5C635E]">
                      {milestone.date}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-base font-bold text-[#1B4332]">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C635E]">
                    {milestone.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#EFE6DD] pt-3 text-xs">
                  <p className="font-semibold tabular-nums text-[#1E2420]">
                    {milestone.time}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[#5C635E]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1B4332]" />
                    <span className="truncate">{milestone.location}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* The 4 Golden Rules (Airbnb House Rules Layout) */}
        <div
          id="golden-rules"
          className="scroll-mt-36 rounded-2xl border border-[#EFE6DD] bg-white p-6 sm:p-8 lg:scroll-mt-24"
          style={{ boxShadow: "var(--shadow-elevated)" }}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-semibold text-[#0284C7]">
                <ShieldCheck className="h-3.5 w-3.5" />
                House Rules
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#1B4332]">
                4 Simple Rules for Everyone
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5C635E]">
                Quick guidelines from Eulim Science Club so every student and
                faculty member has a fun, fair Christmas gift exchange.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
              {GOLDEN_RULES.map((rule) => {
                const Icon = RULE_ICONS[rule.iconName];
                return (
                  <div
                    key={rule.id}
                    className="flex items-start gap-3.5 rounded-xl border border-[#EFE6DD] bg-[#FFFDF9] p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7F3EB] text-[#C1121F]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#1B4332]">
                        {rule.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#5C635E]">
                        {rule.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
