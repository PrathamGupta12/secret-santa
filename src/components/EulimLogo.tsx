import React from "react";

interface EulimLogoProps {
  compact?: boolean;
}

/**
 * Custom SVG brand mark combining an Erlenmeyer flask & orbital atom inside
 * a festive Christmas ornament bauble for Eulim Science Club.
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
          {/* Ornament Cap & Ring */}
          <circle
            cx="24"
            cy="5.5"
            r="2.5"
            stroke="#C59B27"
            strokeWidth="2"
          />
          <rect
            x="19.5"
            y="8"
            width="9"
            height="4"
            rx="1.5"
            fill="#C59B27"
          />
          {/* Main Bauble Body */}
          <circle
            cx="24"
            cy="27"
            r="16.5"
            fill="#1B4332"
            stroke="#C59B27"
            strokeWidth="1.5"
          />
          {/* Subtle Festive Crimson Ribbon Arc */}
          <path
            d="M9.5 22.5C15.5 25.5 32.5 25.5 38.5 22.5"
            stroke="#C1121F"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.9"
          />
          {/* Atom Orbitals */}
          <ellipse
            cx="24"
            cy="27.5"
            rx="11"
            ry="4.5"
            transform="rotate(-28 24 27.5)"
            stroke="#E0F2FE"
            strokeWidth="1.2"
            opacity="0.7"
          />
          <ellipse
            cx="24"
            cy="27.5"
            rx="11"
            ry="4.5"
            transform="rotate(28 24 27.5)"
            stroke="#E0F2FE"
            strokeWidth="1.2"
            opacity="0.7"
          />
          {/* Erlenmeyer Flask Silhouette */}
          <path
            d="M21.5 18.5H26.5M22.5 18.5V23L17.8 32.5C17.3 33.5 18 34.7 19.1 34.7H28.9C30 34.7 30.7 33.5 30.2 32.5L25.5 23V18.5"
            stroke="#FFFDF9"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Crimson Elixir Inside Flask */}
          <path
            d="M19.4 30.5H28.6L29.6 32.5C29.9 33.1 29.5 33.8 28.8 33.8H19.2C18.5 33.8 18.1 33.1 18.4 32.5L19.4 30.5Z"
            fill="#C1121F"
          />
          {/* Sparkle */}
          <circle cx="33.5" cy="18.5" r="1.3" fill="#E0F2FE" />
        </svg>
      </div>

      <div className="flex flex-col leading-tight">
        <span className="font-display text-[17px] font-bold tracking-tight text-[#1B4332]">
          Eulim{" "}
          <span className="text-[#C1121F]">
            Secret Santa
          </span>
        </span>
        {!compact && (
          <span className="text-[11px] font-medium tracking-wide text-[#5C635E]">
            CHRIST University Delhi NCR
          </span>
        )}
      </div>
    </div>
  );
}
