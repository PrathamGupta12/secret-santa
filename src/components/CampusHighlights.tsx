"use client";

import React from "react";
import { Clock, MapPin, Sparkles } from "lucide-react";
import { CAMPUS_SPOTLIGHTS } from "@/data/eventData";
import { CardMedia } from "./CardMedia";

export function CampusHighlights() {
  return (
    <section
      id="venue-booth"
      className="scroll-mt-36 border-t border-[#EFE6DD] bg-[#FFFDF9] py-12 sm:py-14 lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EFE6DD] bg-[#F7F3EB] px-3 py-1 text-xs font-semibold text-[#1B4332]">
              <MapPin className="h-3.5 w-3.5 text-[#C1121F]" />
              CHRIST Delhi NCR Campus
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#1B4332] sm:text-3xl">
              Drop-off Map, Auditorium &amp; Photo Booth
            </h2>
            <p className="mt-1 text-sm text-[#5C635E]">
              Where to drop your wrapped gift, grab eco-wrapping supplies, and
              join the Dec 18 Christmas celebration.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CAMPUS_SPOTLIGHTS.map((spot) => (
            <article
              key={spot.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#EFE6DD] bg-white transition-shadow hover:shadow-[0_6px_20px_rgba(27,67,50,0.06)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F3EB]">
                <CardMedia
                  imageUrl={spot.imageUrl}
                  alt={spot.title}
                  artwork={spot.artwork}
                />
                <span className="absolute left-3 top-3 rounded-full border border-[#EFE6DD]/80 bg-[#FFFDF9]/95 px-3 py-1 text-[11px] font-bold text-[#1B4332] shadow-xs">
                  {spot.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-base font-bold text-[#1B4332]">
                  {spot.title}
                </h3>

                <div className="mt-2 space-y-1 text-xs font-medium text-[#5C635E]">
                  <p className="flex items-center gap-1.5 text-[#C1121F]">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span>{spot.timing}</span>
                  </p>
                  <p className="flex items-center gap-1.5 text-[#1B4332]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{spot.location}</span>
                  </p>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-[#5C635E]">
                  {spot.summary}
                </p>

                <ul className="mt-3 space-y-1.5 border-t border-[#EFE6DD] pt-3 text-[11.5px] text-[#1E2420]">
                  {spot.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-1.5">
                      <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-[#C59B27]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
