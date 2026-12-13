import React from "react";

interface EulimLogoProps {
  compact?: boolean;
}

/**
 * Festive snow-white & Santa-crimson Christmas ornament + science flask SVG mark.
 */
export function EulimLogo({ compact = false }: EulimLogoProps) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10"
          aria-hidden="true"
        >
          {/* Ornament Ring & Gold Cap */}
          <circle cx="24" cy="5.5" r="2.5" stroke="#C59B27" strokeWidth="2" />
          <rect x="19.5" y="8" width="9" height="4" rx="1.5" fill="#C59B27" />
          {/* Evergreen Holly Sprig under Cap */}
          <path
            d="M19 12.5 C15 10.5, 11.5 12, 12 15 C14.5 16, 17.5 14.5, 19 12.5 Z"
            fill="#166534"
            stroke="#14532d"
            strokeWidth="0.9"
          />
          <path
            d="M29 12.5 C33 10.5, 36.5 12, 36 15 C33.5 16, 30.5 14.5, 29 12.5 Z"
            fill="#14532d"
            stroke="#14532d"
            strokeWidth="0.9"
          />
          {/* Santa Crimson Bauble */}
          <circle
            cx="24"
            cy="27"
            r="16.5"
            fill="#C1121F"
            stroke="#9B0E18"
            strokeWidth="1.5"
          />
          {/* Snowy White Shine Ribbon */}
          <path
            d="M10 22C16 25 32 25 38 22"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.9"
          />
          {/* Atom Ring */}
          <ellipse
            cx="24"
            cy="28"
            rx="10.5"
            ry="4.2"
            transform="rotate(-24 24 28)"
            stroke="#FFE5E7"
            strokeWidth="1.2"
            opacity="0.65"
          />
          {/* Flask Icon */}
          <path
            d="M21.5 18.5H26.5M22.5 18.5V23L17.8 32.5C17.3 33.5 18 34.7 19.1 34.7H28.9C30 34.7 30.7 33.5 30.2 32.5L25.5 23V18.5"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="33.5" cy="18.5" r="1.4" fill="#FBF4DC" />
        </svg>
      </div>

      <div className="flex flex-col leading-tight">
        <span className="font-display text-[17px] font-bold tracking-tight text-[#221D1E]">
          Eulim <span className="text-[#C1121F]">Secret Santa</span>
        </span>
        {!compact && (
          <span className="text-[11px] font-medium tracking-wide text-[#665B5D]">
            CHRIST University Delhi NCR
          </span>
        )}
      </div>
    </div>
  );
}
