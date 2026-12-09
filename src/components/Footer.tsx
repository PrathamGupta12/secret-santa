import React from "react";
import { MapPin } from "lucide-react";
import { EulimLogo } from "./EulimLogo";

interface FooterProps {
  onOpenRegistration: () => void;
  onJumpTo: (id: string) => void;
}

export function Footer({ onOpenRegistration, onJumpTo }: FooterProps) {
  return (
    <footer className="border-t border-[#F2DCDC] bg-white py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#F2DCDC] pb-8 md:flex-row md:items-center">
          <div>
            <EulimLogo />
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#665B5D]">
              <strong className="font-semibold text-[#221D1E]">
                Eulim Science Club
              </strong>{" "}
              — CHRIST (Deemed to be University), Delhi NCR Campus.
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#665B5D]">
              <MapPin className="h-3.5 w-3.5 text-[#C1121F]" />
              <span>Mariam Nagar, Ghaziabad</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
            <button
              type="button"
              onClick={() => onJumpTo("top")}
              className="rounded-full px-4 py-2 text-[#221D1E] transition-colors hover:bg-[#FFF0F1] hover:text-[#C1121F]"
            >
              Draw
            </button>
            <button
              type="button"
              onClick={() => onJumpTo("santa-hub")}
              className="rounded-full px-4 py-2 text-[#221D1E] transition-colors hover:bg-[#FFF0F1] hover:text-[#C1121F]"
            >
              Santa Chat
            </button>
            <button
              type="button"
              onClick={() => onJumpTo("santa-rules")}
              className="rounded-full px-4 py-2 text-[#221D1E] transition-colors hover:bg-[#FFF0F1] hover:text-[#C1121F]"
            >
              Rules
            </button>
            <button
              type="button"
              onClick={onOpenRegistration}
              className="rounded-full bg-[#C1121F] px-5 py-2 text-white transition-colors hover:bg-[#9B0E18]"
            >
              Join Secret Santa
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 pt-6 text-xs text-[#665B5D] sm:flex-row">
          <p>© Eulim Science Club • CHRIST Delhi NCR Campus</p>
          <p className="font-semibold text-[#C1121F]">
            Merry Christmas &amp; Happy Secret Santa 🎅
          </p>
        </div>
      </div>
    </footer>
  );
}
