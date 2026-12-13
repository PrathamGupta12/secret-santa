import React from "react";
import { MapPin } from "lucide-react";
import { EulimLogo } from "./EulimLogo";
import type { EntryMode } from "./RegistrationModal";

interface FooterProps {
  isAuthenticated: boolean;
  onOpenEntry: (mode: EntryMode) => void;
  onJumpTo: (id: string) => void;
}

/** Minimalist repeating pine-tree & snow silhouette border above the footer divider */
function FooterPineBorder() {
  return (
    <div aria-hidden="true" className="w-full overflow-hidden pt-5">
      <svg className="block h-6 w-full">
        <defs>
          <pattern
            id="footer-pine-silhouette"
            width="46"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            {/* Primary Pine Tree Silhouette */}
            <path
              d="M12 3 L18 12.5 L15 12.5 L19.5 20.5 L4.5 20.5 L9 12.5 L6 12.5 Z"
              fill="#166534"
              fillOpacity="0.38"
            />
            <rect
              x="11"
              y="20.5"
              width="2"
              height="3.5"
              fill="#14532d"
              fillOpacity="0.42"
            />
            {/* Companion Small Pine */}
            <path
              d="M34 8 L38 15 L36 15 L39.5 21 L28.5 21 L32 15 L30 15 Z"
              fill="#14532d"
              fillOpacity="0.3"
            />
            <rect
              x="33.2"
              y="21"
              width="1.6"
              height="3"
              fill="#14532d"
              fillOpacity="0.34"
            />
            {/* Tiny Red Holly Berry & Snow Specks */}
            <circle cx="23.5" cy="18" r="1.5" fill="#C1121F" fillOpacity="0.6" />
            <circle cx="4" cy="7" r="1.1" fill="#E6C5C7" fillOpacity="0.8" />
            <circle cx="26" cy="5.5" r="1" fill="#E6C5C7" fillOpacity="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="24" fill="url(#footer-pine-silhouette)" />
      </svg>
    </div>
  );
}

export function Footer({
  isAuthenticated,
  onOpenEntry,
  onJumpTo,
}: FooterProps) {
  return (
    <footer className="border-t border-[#F2DCDC] bg-white py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 pb-3 md:flex-row md:items-center">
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
              className="rounded-full px-4 py-2 text-[#221D1E] transition-colors hover:bg-emerald-50 hover:text-emerald-800"
            >
              Rules
            </button>
            <button
              type="button"
              onClick={() => onOpenEntry(isAuthenticated ? "login" : "register")}
              className="rounded-full bg-[#C1121F] px-5 py-2 text-white transition-colors hover:bg-[#9B0E18]"
            >
              {isAuthenticated ? "My Official Pass" : "First-Time Draw / Login"}
            </button>
          </div>
        </div>

        <FooterPineBorder />

        <div className="flex flex-col items-center justify-between gap-2 border-t border-[#F2DCDC] pt-6 text-xs text-[#665B5D] sm:flex-row">
          <p>© Eulim Science Club • CHRIST Delhi NCR Campus</p>
          <p className="inline-flex flex-wrap items-center justify-center gap-1.5 font-semibold">
            <span className="text-red-700">Merry Christmas</span>
            <span className="text-[#665B5D]">&amp;</span>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-emerald-800">
              Happy Secret Santa
            </span>
            <span aria-hidden="true">🎅</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
