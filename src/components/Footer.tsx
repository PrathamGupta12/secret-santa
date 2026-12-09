import React from "react";
import { Atom, Heart, MapPin, Sparkles } from "lucide-react";
import { EulimLogo } from "./EulimLogo";

interface FooterProps {
  onOpenRegistration: () => void;
  onOpenWishlist: () => void;
}

export function Footer({ onOpenRegistration, onOpenWishlist }: FooterProps) {
  return (
    <footer className="border-t border-[#EFE6DD] bg-[#FFFDF9] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-[#EFE6DD] pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <EulimLogo />
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5C635E]">
              <strong className="font-semibold text-[#1B4332]">
                Eulim Science Club
              </strong>{" "}
              — School of Sciences, CHRIST (Deemed to be University), Delhi NCR
              Campus, Mariam Nagar, Ghaziabad.
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#5C635E]">
              <MapPin className="h-3.5 w-3.5 text-[#C1121F]" />
              <span>Mariam Nagar, Meerut Road, Ghaziabad – 201003</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                Secret Santa
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#5C635E]">
                <li>
                  <a href="#top" className="hover:text-[#C1121F]">
                    Live Draw Simulator
                  </a>
                </li>
                <li>
                  <a href="#gift-grid" className="hover:text-[#C1121F]">
                    Curated Gift Drops
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenRegistration}
                    className="hover:text-[#C1121F]"
                  >
                    Register &amp; Get Ticket
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenWishlist}
                    className="hover:text-[#C1121F]"
                  >
                    My Hint Wishlist
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                Holiday Gala
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#5C635E]">
                <li>
                  <a href="#schedule-rules" className="hover:text-[#C1121F]">
                    Dec 2026 Timeline
                  </a>
                </li>
                <li>
                  <a href="#golden-rules" className="hover:text-[#C1121F]">
                    4 Golden Rules
                  </a>
                </li>
                <li>
                  <a href="#venue-booth" className="hover:text-[#C1121F]">
                    Block A Drop-off &amp; Booth
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                Science Wings
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#5C635E]">
                <li className="flex items-center gap-1.5">
                  <Atom className="h-3.5 w-3.5 text-[#0284C7]" />
                  <span>BCA &amp; Data Science</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
                  <span>Life Sciences &amp; Biotech</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Heart className="h-3.5 w-3.5 text-[#C1121F]" />
                  <span>EMS / CMS &amp; Faculty</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs text-[#5C635E] sm:flex-row">
          <p>
            © 2026 Eulim Science Club • School of Sciences, CHRIST Delhi NCR
            Campus.
          </p>
          <p className="font-medium text-[#1B4332]">
            Merry Christmas from Eulim Science Club • See you at the Dec 18 Reveal!
          </p>
        </div>
      </div>
    </footer>
  );
}
