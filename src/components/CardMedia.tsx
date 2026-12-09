"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { ArtworkVariant } from "@/data/eventData";
import { GiftArtwork } from "./GiftArtwork";

interface CardMediaProps {
  imageUrl: string;
  alt: string;
  artwork: ArtworkVariant;
  className?: string;
}

/**
 * Renders a curated web photograph with an instant, crisp SVG fallback if
 * offline or blocked so zero cards ever show broken image placeholders.
 */
export function CardMedia({
  imageUrl,
  alt,
  artwork,
  className = "",
}: CardMediaProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !imageUrl) {
    return <GiftArtwork variant={artwork} className={className} />;
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#F7F3EB] ${className}`}>
      <Image
        src={imageUrl}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
