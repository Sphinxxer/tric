"use client";

import Image from "next/image";
import { useState } from "react";
import { galleryImages } from "@/data/site";

function GalleryImageCard({ image, featured }) {
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <div
      className={`relative min-h-[220px] overflow-hidden rounded-lg border border-slate-200 bg-[#061A2E] ${
        featured ? "lg:row-span-2 lg:min-h-[460px]" : ""
      }`}
    >
      {hasImageError ? (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(0,180,216,0.28),transparent_34%),linear-gradient(135deg,#061A2E,#0B2B47)]" />
      ) : (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
          onError={() => setHasImageError(true)}
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061A2E]/65 via-transparent to-transparent" />
      <p className="absolute bottom-4 left-4 rounded-md bg-white/90 px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-[#061A2E]">
        {image.label}
      </p>
    </div>
  );
}

export default function GalleryGrid({ compact = false }) {
  const images = compact ? galleryImages.slice(0, 6) : galleryImages;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, index) => (
        <GalleryImageCard
          key={image.src}
          image={image}
          featured={index === 0 && !compact}
        />
      ))}
    </div>
  );
}
