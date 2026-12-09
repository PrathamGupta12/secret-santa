"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import {
  GIFT_IDEAS,
  type BudgetOption,
  type DateOption,
  type GiftCategoryId,
  type GiftExperienceItem,
  type SecretSantaRegistration,
  type SectionTargetId,
  type WingOption,
} from "@/data/eventData";
import { CampusHighlights } from "./CampusHighlights";
import { CategoryStrip } from "./CategoryStrip";
import { DetailModal } from "./DetailModal";
import { EventRulesTimeline } from "./EventRulesTimeline";
import { Footer } from "./Footer";
import { GiftExperienceGrid } from "./GiftExperienceGrid";
import { HeroDrawSimulator } from "./HeroDrawSimulator";
import { Navbar } from "./Navbar";
import { RegistrationModal } from "./RegistrationModal";
import { SnowfallOverlay } from "./SnowfallOverlay";
import { WishlistDrawer } from "./WishlistDrawer";

const WISHLIST_STORAGE_KEY = "eulim-santa-wishlist-2026";
const REGISTRATION_STORAGE_KEY = "eulim-santa-registration-2026";
const SNOW_STORAGE_KEY = "eulim-santa-snow-2026";
const LOCAL_STORAGE_EVENT = "eulim-local-storage-change";

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCAL_STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCAL_STORAGE_EVENT, callback);
  };
}

function readStorageRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorageRaw(key: string, value: string | null) {
  try {
    if (value === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, value);
    }
    window.dispatchEvent(new Event(LOCAL_STORAGE_EVENT));
  } catch {
    // Safe no-op
  }
}

function useStoredString(key: string, serverDefault: string | null) {
  return useSyncExternalStore(
    subscribeStorage,
    () => readStorageRaw(key),
    () => serverDefault
  );
}

export function SecretSantaApp() {
  const [activeCategory, setActiveCategory] = useState<GiftCategoryId>("all");
  const [activeSection, setActiveSection] = useState<SectionTargetId | null>(
    null
  );
  const [selectedWing, setSelectedWing] = useState<WingOption>("All Wings");
  const [selectedDate, setSelectedDate] = useState<DateOption>("Dec 2026");
  const [selectedBudget, setSelectedBudget] =
    useState<BudgetOption>("₹200 – ₹500");

  const wishlistRaw = useStoredString(WISHLIST_STORAGE_KEY, "[]");
  const registrationRaw = useStoredString(REGISTRATION_STORAGE_KEY, null);
  const snowRaw = useStoredString(SNOW_STORAGE_KEY, "true");

  const [selectedItem, setSelectedItem] = useState<GiftExperienceItem | null>(
    null
  );
  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);
  const [isRegistrationOpen, setIsRegistrationOpen] = useState<boolean>(false);

  const wishlistIds = useMemo<string[]>(() => {
    if (!wishlistRaw) return [];
    try {
      const parsed = JSON.parse(wishlistRaw);
      return Array.isArray(parsed)
        ? parsed.filter((x): x is string => typeof x === "string")
        : [];
    } catch {
      return [];
    }
  }, [wishlistRaw]);

  const registration = useMemo<SecretSantaRegistration | null>(() => {
    if (!registrationRaw) return null;
    try {
      const parsed = JSON.parse(registrationRaw) as SecretSantaRegistration;
      return parsed && parsed.participantCode ? parsed : null;
    } catch {
      return null;
    }
  }, [registrationRaw]);

  const snowEnabled = snowRaw === null ? true : snowRaw === "true";

  const toggleWishlist = (id: string) => {
    const next = wishlistIds.includes(id)
      ? wishlistIds.filter((item) => item !== id)
      : [...wishlistIds, id];
    writeStorageRaw(WISHLIST_STORAGE_KEY, JSON.stringify(next));
  };

  const handleSaveRegistration = (reg: SecretSantaRegistration) => {
    writeStorageRaw(REGISTRATION_STORAGE_KEY, JSON.stringify(reg));
  };

  const handleResetRegistration = () => {
    writeStorageRaw(REGISTRATION_STORAGE_KEY, null);
  };

  const handleToggleSnow = () => {
    writeStorageRaw(SNOW_STORAGE_KEY, String(!snowEnabled));
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectCategory = (category: GiftCategoryId) => {
    setActiveSection(null);
    setActiveCategory(category);
    scrollToElement("gift-grid");
  };

  const handleJumpToSection = (sectionId: SectionTargetId) => {
    setActiveSection(sectionId);
    scrollToElement(sectionId);
  };

  const resetAllFilters = () => {
    setActiveSection(null);
    setActiveCategory("all");
    setSelectedWing("All Wings");
    setSelectedDate("Dec 2026");
    setSelectedBudget("₹200 – ₹500");
  };

  const hasActiveFilters =
    activeCategory !== "all" ||
    selectedWing !== "All Wings" ||
    selectedDate !== "Dec 2026" ||
    selectedBudget !== "₹200 – ₹500";

  const filteredItems = useMemo(() => {
    return GIFT_IDEAS.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }

      if (selectedWing !== "All Wings" && !item.wings.includes(selectedWing)) {
        return false;
      }

      if (
        selectedDate !== "Dec 2026" &&
        item.dateWindow !== "Both Dates" &&
        item.dateWindow !== selectedDate
      ) {
        return false;
      }

      if (selectedBudget !== "₹200 – ₹500") {
        if (selectedBudget === "Under ₹250" && item.minPrice > 250) {
          return false;
        }
        if (
          selectedBudget === "₹250 – ₹400" &&
          (item.maxPrice < 250 || item.minPrice > 400)
        ) {
          return false;
        }
        if (selectedBudget === "₹400 – ₹500" && item.maxPrice < 400) {
          return false;
        }
      }

      return true;
    });
  }, [activeCategory, selectedWing, selectedDate, selectedBudget]);

  const savedItems = useMemo(
    () => GIFT_IDEAS.filter((item) => wishlistIds.includes(item.id)),
    [wishlistIds]
  );

  const activeFilterSummary = useMemo(() => {
    const parts: string[] = [];
    if (selectedWing !== "All Wings") parts.push(selectedWing);
    if (selectedDate !== "Dec 2026") parts.push(selectedDate);
    if (selectedBudget !== "₹200 – ₹500") parts.push(selectedBudget);
    return parts.length > 0
      ? `Showing ${parts.join(" • ")}`
      : "Thoughtful ₹180–₹495 gifts students actually love";
  }, [selectedWing, selectedDate, selectedBudget]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFDF9]">
      <SnowfallOverlay enabled={snowEnabled} />

      <Navbar
        selectedWing={selectedWing}
        onSelectWing={setSelectedWing}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        selectedBudget={selectedBudget}
        onSelectBudget={setSelectedBudget}
        wishlistCount={wishlistIds.length}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenRegistration={() => setIsRegistrationOpen(true)}
        isRegistered={Boolean(registration)}
        participantCode={registration?.participantCode}
        snowEnabled={snowEnabled}
        onToggleSnow={handleToggleSnow}
        onApplySearchScroll={() => scrollToElement("gift-grid")}
      />

      <CategoryStrip
        activeCategory={activeCategory}
        activeSection={activeSection}
        onSelectCategory={handleSelectCategory}
        onJumpToSection={handleJumpToSection}
      />

      <main className="flex-1">
        <HeroDrawSimulator
          onOpenRegistration={() => setIsRegistrationOpen(true)}
          onExploreGifts={() => scrollToElement("gift-grid")}
          registeredCodename={registration?.codename}
        />

        <GiftExperienceGrid
          items={filteredItems}
          wishlistIds={wishlistIds}
          onToggleWishlist={toggleWishlist}
          onSelectItem={setSelectedItem}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={resetAllFilters}
          activeFilterSummary={activeFilterSummary}
        />

        <CampusHighlights />

        <EventRulesTimeline
          onOpenRegistration={() => setIsRegistrationOpen(true)}
        />
      </main>

      <Footer
        onOpenRegistration={() => setIsRegistrationOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      {/* Detail Modal */}
      <DetailModal
        item={selectedItem}
        isSaved={selectedItem ? wishlistIds.includes(selectedItem.id) : false}
        onClose={() => setSelectedItem(null)}
        onToggleWishlist={toggleWishlist}
      />

      {/* Registration & Pass Modal */}
      <RegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
        existingRegistration={registration}
        onSaveRegistration={handleSaveRegistration}
        onResetRegistration={handleResetRegistration}
      />

      {/* Saved Hints / Wishlist Slide-over Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        savedItems={savedItems}
        onRemoveItem={toggleWishlist}
        onSelectItem={setSelectedItem}
        onOpenRegistration={() => setIsRegistrationOpen(true)}
        isRegistered={Boolean(registration)}
      />
    </div>
  );
}
