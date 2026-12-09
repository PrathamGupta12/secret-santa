import React from "react";
import type { ArtworkVariant } from "@/data/eventData";

interface GiftArtworkProps {
  variant: ArtworkVariant;
  className?: string;
}

/**
 * Custom crisp vector SVG thumbnails for every gift & gala card so zero external
 * image URLs can fail or 404.
 */
export function GiftArtwork({ variant, className = "" }: GiftArtworkProps) {
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      {renderScene(variant)}
    </div>
  );
}

function renderScene(variant: ArtworkVariant) {
  switch (variant) {
    case "prism":
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="prismBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="55%" stopColor="#F7F3EB" />
              <stop offset="100%" stopColor="#FCE7E9" />
            </linearGradient>
            <linearGradient id="prismFace1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0284C7" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="prismFace2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#C1121F" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#D4A373" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#prismBg)" />
          {/* Light Beam */}
          <path d="M0 175 L155 145 L155 155 L0 190 Z" fill="#FFFDF9" opacity="0.85" />
          <path d="M245 130 L400 85 L400 105 L245 140 Z" fill="#C1121F" opacity="0.22" />
          <path d="M245 140 L400 135 L400 155 L245 150 Z" fill="#C59B27" opacity="0.26" />
          <path d="M245 150 L400 185 L400 205 L245 160 Z" fill="#0284C7" opacity="0.24" />
          {/* Isometric Cube */}
          <polygon points="200,72 266,110 200,148 134,110" fill="#FFFFFF" fillOpacity="0.85" stroke="#1B4332" strokeWidth="2" />
          <polygon points="134,110 200,148 200,224 134,186" fill="url(#prismFace1)" stroke="#1B4332" strokeWidth="2" />
          <polygon points="266,110 200,148 200,224 266,186" fill="url(#prismFace2)" stroke="#1B4332" strokeWidth="2" />
          {/* Snowflakes */}
          <circle cx="82" cy="68" r="4" fill="#0284C7" opacity="0.4" />
          <circle cx="322" cy="60" r="5" fill="#C59B27" opacity="0.5" />
          <circle cx="300" cy="238" r="4" fill="#1B4332" opacity="0.25" />
        </svg>
      );

    case "terrarium":
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="terraBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ECFDF5" />
              <stop offset="100%" stopColor="#F7F3EB" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#terraBg)" />
          <circle cx="200" cy="155" r="105" fill="#1B4332" opacity="0.06" />
          {/* Cork Stopper */}
          <path d="M180 50 H220 L216 74 H184 Z" fill="#D4A373" stroke="#1B4332" strokeWidth="2" />
          {/* Flask Body */}
          <path
            d="M182 74 H218 V116 L272 218 C278 230 269 244 256 244 H144 C131 244 122 230 128 218 L182 116 V74 Z"
            fill="#FFFFFF"
            fillOpacity="0.82"
            stroke="#1B4332"
            strokeWidth="2.5"
          />
          {/* Pebbles & Soil Layers */}
          <path d="M135 215 H265 L270 226 C272 234 265 241 256 241 H144 C135 241 128 234 130 226 Z" fill="#5C635E" opacity="0.4" />
          <ellipse cx="170" cy="228" rx="12" ry="6" fill="#D4A373" />
          <ellipse cx="205" cy="230" rx="15" ry="7" fill="#9CA3AF" />
          <ellipse cx="235" cy="227" rx="11" ry="5" fill="#D4A373" />
          {/* Moss & Pine Sprig */}
          <path d="M148 214 C155 190 185 186 200 198 C215 184 245 190 252 214 Z" fill="#1B4332" />
          <path d="M200 196 V142" stroke="#1B4332" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M200 175 L182 162 M200 162 L218 148 M200 152 L185 140" stroke="#2D6A4F" strokeWidth="3" strokeLinecap="round" />
          {/* Crimson Ribbon Bow */}
          <path d="M178 95 H222" stroke="#C1121F" strokeWidth="5" strokeLinecap="round" />
          <circle cx="200" cy="95" r="5" fill="#C1121F" />
        </svg>
      );

    case "keycap":
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="keyBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F7F3EB" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#keyBg)" />
          {/* Frosted Acrylic Base */}
          <rect x="76" y="102" width="248" height="106" rx="18" fill="#FFFFFF" stroke="#1B4332" strokeWidth="2.5" />
          <rect x="86" y="112" width="228" height="86" rx="12" fill="#F7F3EB" />
          {/* 4 Festive Keycaps */}
          <g>
            <rect x="98" y="124" width="46" height="58" rx="9" fill="#C1121F" stroke="#1E2420" strokeWidth="2" />
            <rect x="104" y="128" width="34" height="38" rx="6" fill="#E02432" />
            <text x="121" y="152" textAnchor="middle" fill="#FFFDF9" fontSize="14" fontWeight="bold" fontFamily="monospace">{"{ }"}</text>
          </g>
          <g>
            <rect x="152" y="124" width="46" height="58" rx="9" fill="#1B4332" stroke="#1E2420" strokeWidth="2" />
            <rect x="158" y="128" width="34" height="38" rx="6" fill="#2D6A4F" />
            <text x="175" y="153" textAnchor="middle" fill="#FFFDF9" fontSize="16" fontWeight="bold">❄</text>
          </g>
          <g>
            <rect x="206" y="124" width="46" height="58" rx="9" fill="#FFFDF9" stroke="#1E2420" strokeWidth="2" />
            <rect x="212" y="128" width="34" height="38" rx="6" fill="#F7F3EB" />
            <text x="229" y="152" textAnchor="middle" fill="#1B4332" fontSize="14" fontWeight="bold" fontFamily="monospace">λ</text>
          </g>
          <g>
            <rect x="260" y="124" width="46" height="58" rx="9" fill="#C59B27" stroke="#1E2420" strokeWidth="2" />
            <rect x="266" y="128" width="34" height="38" rx="6" fill="#D4A373" />
            <text x="283" y="152" textAnchor="middle" fill="#1E2420" fontSize="13" fontWeight="bold" fontFamily="monospace">★</text>
          </g>
          <circle cx="112" cy="70" r="6" fill="#C1121F" opacity="0.2" />
          <circle cx="315" cy="240" r="8" fill="#0284C7" opacity="0.2" />
        </svg>
      );

    case "cocoa":
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="cocoaBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDF2F2" />
              <stop offset="100%" stopColor="#F7F3EB" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#cocoaBg)" />
          {/* Steam Waves */}
          <path d="M170 76 C162 62 178 52 170 38" stroke="#C59B27" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
          <path d="M200 70 C192 54 208 44 200 28" stroke="#C1121F" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
          <path d="M230 78 C222 64 238 54 230 40" stroke="#1B4332" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5" />
          {/* Beaker Handle */}
          <path d="M262 128 H292 C304 128 310 138 310 152 V176 C310 190 302 198 290 198 H262" fill="none" stroke="#1B4332" strokeWidth="6" strokeLinecap="round" />
          {/* Glass Beaker */}
          <rect x="132" y="96" width="132" height="146" rx="14" fill="#FFFFFF" fillOpacity="0.9" stroke="#1B4332" strokeWidth="2.5" />
          {/* Rich Cocoa Liquid */}
          <path d="M136 142 H260 V226 C260 233 254 238 247 238 H149 C142 238 136 233 136 226 Z" fill="#5C3A21" />
          {/* Marshmallows */}
          <rect x="155" y="132" width="22" height="16" rx="5" fill="#FFFDF9" stroke="#EFE6DD" strokeWidth="1.5" />
          <rect x="186" y="128" width="24" height="17" rx="5" fill="#FFFDF9" stroke="#EFE6DD" strokeWidth="1.5" />
          <rect x="218" y="133" width="20" height="15" rx="5" fill="#FFFDF9" stroke="#EFE6DD" strokeWidth="1.5" />
          {/* Beaker Graduations */}
          <line x1="150" y1="162" x2="174" y2="162" stroke="#E0F2FE" strokeWidth="2" />
          <line x1="150" y1="184" x2="166" y2="184" stroke="#E0F2FE" strokeWidth="2" />
          <line x1="150" y1="206" x2="174" y2="206" stroke="#E0F2FE" strokeWidth="2" />
          <text x="182" y="210" fill="#FFFDF9" fontSize="11" fontFamily="monospace" opacity="0.85">350mL</text>
          {/* Cinnamon Stick */}
          <rect x="228" y="76" width="10" height="72" rx="4" transform="rotate(18 228 76)" fill="#C59B27" stroke="#1B4332" strokeWidth="1.5" />
        </svg>
      );

    case "mystery-box":
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="mystBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1B4332" />
              <stop offset="100%" stopColor="#2D5A45" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#mystBg)" />
          {/* Stars & Atom Orbits */}
          <circle cx="70" cy="65" r="2.5" fill="#E0F2FE" opacity="0.8" />
          <circle cx="330" cy="80" r="3" fill="#C59B27" />
          <circle cx="95" cy="230" r="2" fill="#FFFDF9" opacity="0.6" />
          <ellipse cx="200" cy="155" rx="135" ry="52" transform="rotate(-14 200 155)" stroke="#E0F2FE" strokeWidth="1.2" opacity="0.25" fill="none" />
          {/* Kraft Gift Crate */}
          <rect x="128" y="122" width="144" height="114" rx="10" fill="#D4A373" stroke="#FFFDF9" strokeWidth="2" />
          <rect x="118" y="102" width="164" height="28" rx="7" fill="#E6BE94" stroke="#FFFDF9" strokeWidth="2" />
          {/* Crimson Vertical Ribbon */}
          <rect x="188" y="102" width="24" height="134" fill="#C1121F" />
          {/* Bow */}
          <path d="M200 102 C175 72 152 84 166 102 Z" fill="#C1121F" stroke="#FFFDF9" strokeWidth="1.5" />
          <path d="M200 102 C225 72 248 84 234 102 Z" fill="#C1121F" stroke="#FFFDF9" strokeWidth="1.5" />
          {/* Wax Seal Badge */}
          <circle cx="200" cy="176" r="22" fill="#FFFDF9" stroke="#C59B27" strokeWidth="2.5" />
          <text x="200" y="183" textAnchor="middle" fill="#1B4332" fontSize="20" fontWeight="bold" fontFamily="serif">ψ?</text>
        </svg>
      );

    case "binary-socks":
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F7F3EB" />
          <circle cx="200" cy="150" r="108" fill="#E0F2FE" opacity="0.55" />
          {/* Left Sock */}
          <g transform="rotate(-10 165 150)">
            <path d="M135 66 H185 V168 L215 196 C225 206 218 228 200 228 H148 C136 228 130 218 130 204 V66 Z" fill="#1B4332" stroke="#1E2420" strokeWidth="2.5" />
            <rect x="130" y="66" width="55" height="20" rx="4" fill="#C1121F" />
            <text x="157" y="120" textAnchor="middle" fill="#FFFDF9" fontSize="13" fontFamily="monospace">1011</text>
            <text x="157" y="142" textAnchor="middle" fill="#E0F2FE" fontSize="16">❄</text>
            <text x="157" y="164" textAnchor="middle" fill="#C59B27" fontSize="13" fontFamily="monospace">0101</text>
          </g>
          {/* Right Sock */}
          <g transform="rotate(10 245 155)">
            <path d="M210 72 H260 V174 L290 202 C300 212 293 234 275 234 H223 C211 234 205 224 205 210 V72 Z" fill="#C1121F" stroke="#1E2420" strokeWidth="2.5" />
            <rect x="205" y="72" width="55" height="20" rx="4" fill="#1B4332" />
            <text x="232" y="128" textAnchor="middle" fill="#FFFDF9" fontSize="15">DNA</text>
            <text x="232" y="152" textAnchor="middle" fill="#FFFDF9" fontSize="16">❄</text>
          </g>
        </svg>
      );

    case "nebula-lamp":
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="orbGlow" cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#D4A373" />
              <stop offset="100%" stopColor="#1B4332" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="#152C22" />
          <circle cx="200" cy="128" r="96" fill="#C59B27" opacity="0.16" />
          {/* Crystal Orb */}
          <circle cx="200" cy="126" r="66" fill="url(#orbGlow)" stroke="#FFFDF9" strokeWidth="2" />
          {/* Saturn Rings Inside */}
          <ellipse cx="200" cy="126" rx="44" ry="13" transform="rotate(-20 200 126)" fill="none" stroke="#FFFDF9" strokeWidth="2.5" />
          <circle cx="200" cy="126" r="16" fill="#FFFDF9" opacity="0.9" />
          <circle cx="172" cy="96" r="2.5" fill="#FFFDF9" />
          <circle cx="234" cy="108" r="2" fill="#E0F2FE" />
          <circle cx="220" cy="158" r="2.5" fill="#FFFDF9" />
          {/* Beechwood Stand */}
          <rect x="148" y="196" width="104" height="32" rx="10" fill="#D4A373" stroke="#FFFDF9" strokeWidth="1.5" />
          <circle cx="200" cy="212" r="4" fill="#C1121F" />
        </svg>
      );

    case "flask-candle":
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F7F3EB" />
          <circle cx="200" cy="110" r="78" fill="#C59B27" opacity="0.12" />
          {/* Flame */}
          <path d="M200 46 C214 68 214 86 200 94 C186 86 186 68 200 46 Z" fill="#C59B27" />
          <path d="M200 60 C207 73 207 84 200 89 C193 84 193 73 200 60 Z" fill="#FFFDF9" />
          <line x1="200" y1="94" x2="200" y2="112" stroke="#1E2420" strokeWidth="3" />
          {/* Amber Bottle */}
          <rect x="150" y="112" width="100" height="20" rx="4" fill="#78350F" stroke="#1E2420" strokeWidth="2" />
          <rect x="136" y="132" width="128" height="118" rx="18" fill="#92400E" stroke="#1E2420" strokeWidth="2.5" />
          {/* Cream Apothecary Label */}
          <rect x="152" y="158" width="96" height="68" rx="6" fill="#FFFDF9" stroke="#C59B27" strokeWidth="1.5" />
          <text x="200" y="182" textAnchor="middle" fill="#1B4332" fontSize="11" fontWeight="bold">EULIM LAB</text>
          <text x="200" y="200" textAnchor="middle" fill="#C1121F" fontSize="12" fontWeight="bold">Formula #25</text>
          <text x="200" y="216" textAnchor="middle" fill="#5C635E" fontSize="9">Cedar & Clove</text>
        </svg>
      );

    case "cookie-tin":
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#FCE7E9" opacity="0.55" />
          <rect width="400" height="300" fill="#F7F3EB" opacity="0.7" />
          {/* Pine Keepsake Tin */}
          <ellipse cx="200" cy="184" rx="112" ry="72" fill="#1B4332" stroke="#C59B27" strokeWidth="3" />
          <ellipse cx="200" cy="168" rx="102" ry="62" fill="#FFFDF9" />
          {/* Gingerbread Star & Flask Cookie */}
          <polygon points="168,128 176,148 197,148 180,160 186,180 168,168 150,180 156,160 139,148 160,148" fill="#D4A373" stroke="#92400E" strokeWidth="2" />
          <path d="M225 135 H241 V152 L258 182 C260 186 257 192 251 192 H215 C209 192 206 186 208 182 L225 152 Z" fill="#C59B27" stroke="#92400E" strokeWidth="2" />
          <circle cx="198" cy="196" r="16" fill="#B45309" stroke="#FFFDF9" strokeWidth="2" />
          <path d="M100 84 L132 108 M300 84 L268 108" stroke="#C1121F" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case "campus-map":
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#E0F2FE" />
          {/* Campus Paths */}
          <path d="M35 230 Q140 180 200 140 T365 65" fill="none" stroke="#FFFDF9" strokeWidth="18" strokeLinecap="round" />
          <path d="M35 230 Q140 180 200 140 T365 65" fill="none" stroke="#1B4332" strokeWidth="2.5" strokeDasharray="6 6" />
          {/* Block A & Auditorium */}
          <rect x="65" y="150" width="84" height="54" rx="10" fill="#1B4332" />
          <text x="107" y="181" textAnchor="middle" fill="#FFFDF9" fontSize="11" fontWeight="bold">BLOCK A</text>
          <rect x="236" y="76" width="100" height="58" rx="10" fill="#FFFFFF" stroke="#1B4332" strokeWidth="2" />
          <text x="286" y="109" textAnchor="middle" fill="#1B4332" fontSize="11" fontWeight="bold">AUDITORIUM</text>
          {/* Crimson Location Pin */}
          <path d="M200 72 C180 72 164 88 164 108 C164 134 200 168 200 168 C200 168 236 134 236 108 C236 88 220 72 200 72 Z" fill="#C1121F" stroke="#FFFDF9" strokeWidth="2.5" />
          <circle cx="200" cy="108" r="11" fill="#FFFDF9" />
          <text x="200" y="256" textAnchor="middle" fill="#1B4332" fontSize="12" fontWeight="bold">CHRIST Delhi NCR • Mariam Nagar</text>
        </svg>
      );

    case "photobooth":
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F7F3EB" />
          {/* Polaroid Frame */}
          <g transform="rotate(-6 200 150)">
            <rect x="115" y="42" width="170" height="214" rx="10" fill="#FFFFFF" stroke="#EFE6DD" strokeWidth="3" />
            <rect x="130" y="58" width="140" height="142" rx="6" fill="#1B4332" />
            {/* Festive Props Silhouette */}
            <circle cx="174" cy="128" r="22" fill="#E0F2FE" />
            <circle cx="226" cy="128" r="22" fill="#FCE7E9" />
            <path d="M164 98 L174 74 L184 98 Z" fill="#C1121F" />
            <path d="M216 98 L226 74 L236 98 Z" fill="#C59B27" />
            <text x="200" y="232" textAnchor="middle" fill="#1B4332" fontSize="12" fontWeight="bold">Eulim Gala &apos;26 ❄</text>
          </g>
          <circle cx="310" cy="80" r="16" fill="#C1121F" opacity="0.18" />
          <circle cx="88" cy="210" r="14" fill="#0284C7" opacity="0.18" />
        </svg>
      );

    case "rules-scroll":
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F7F3EB" />
          {/* Parchment Charter */}
          <rect x="96" y="48" width="208" height="204" rx="16" fill="#FFFFFF" stroke="#1B4332" strokeWidth="2.5" />
          <rect x="122" y="76" width="156" height="12" rx="6" fill="#1B4332" />
          <rect x="122" y="106" width="120" height="8" rx="4" fill="#D4A373" />
          <rect x="122" y="128" width="144" height="8" rx="4" fill="#EFE6DD" />
          <rect x="122" y="150" width="132" height="8" rx="4" fill="#EFE6DD" />
          <rect x="122" y="172" width="110" height="8" rx="4" fill="#EFE6DD" />
          {/* Official Crimson Stamp */}
          <circle cx="250" cy="204" r="26" fill="#C1121F" />
          <circle cx="250" cy="204" r="20" fill="none" stroke="#FFFDF9" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="250" y="208" textAnchor="middle" fill="#FFFDF9" fontSize="10" fontWeight="bold">₹500 CAP</text>
        </svg>
      );
  }
}
