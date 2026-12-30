"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Maximize2 } from "lucide-react";
import {
  allGalleryCategoryOrder,
  galleryImages,
  type GalleryCategory,
} from "@/config/images";
import { Lightbox, type LightboxItem } from "./Lightbox";

const ease = [0.22, 1, 0.36, 1] as const;

type FilterValue = "All" | GalleryCategory;

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Only show categories containing actual uploaded images
  const availableCategories = useMemo<FilterValue[]>(() => {
    const present = new Set(galleryImages.map((img) => img.category));
    const ordered = allGalleryCategoryOrder.filter((cat) => present.has(cat));
    return ["All", ...ordered];
  }, []);

  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return galleryImages;
    return galleryImages.filter((img) => img.category === activeCategory);
  }, [activeCategory]);

  const lightboxItems: LightboxItem[] = filteredImages.map((img) => ({
    id: img.id,
    src: img.src,
    alt: img.alt,
    title: img.title,
    caption: img.caption,
    category: img.category,
  }));

  return (
    <section
      id="gallery"
      className="relative bg-ivory-warm py-24 sm:py-32 border-t border-gold/25 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Heading + Dynamic Category Filter */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="flex items-center gap-3.5">
              <span className="h-px w-8 bg-gold-deep" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-maroon">
                Curated Visual Archive
              </span>
            </div>
            <h2 className="mt-4 font-serif text-[clamp(2.3rem,4.5vw,3.9rem)] font-normal leading-[1.06] text-charcoal">
              Moments That{" "}
              <span className="italic text-maroon">Define Me.</span>
            </h2>
          </motion.div>

          {/* Smooth Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-2"
          >
            {availableCategories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIdx(null);
                  }}
                  className={`relative px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                    isSelected
                      ? "text-ivory"
                      : "text-charcoal/70 border border-gold/35 hover:border-maroon hover:text-maroon"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-maroon"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 gold-hairline w-full" />

        {/* Editorial Masonry Grid */}
        <div
          className={`mt-12 grid grid-cols-1 gap-8 ${
            filteredImages.length === 1
              ? "md:grid-cols-1 max-w-xl mx-auto"
              : filteredImages.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, idx) => (
              <motion.button
                key={img.id}
                layout
                type="button"
                onClick={() => setLightboxIdx(idx)}
                initial={{ opacity: 0, scale: 0.96, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.55, ease }}
                aria-label={`Open ${img.title} in fullscreen lightbox`}
                className="group relative flex flex-col overflow-hidden border border-gold/40 bg-ivory p-3 sm:p-4 text-left shadow-[0_16px_45px_rgba(21,21,21,0.06)] transition-all duration-500 hover:border-maroon hover:shadow-[0_24px_60px_rgba(64,15,32,0.14)]"
              >
                <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-ivory-warm">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 92vw, 46vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                    style={{ objectPosition: img.objectPosition }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-gold/60 bg-charcoal/55 text-ivory opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:bg-gold group-hover:text-maroon-deep">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                  <span className="absolute left-4 bottom-4 border border-gold/55 bg-charcoal/65 px-3 py-1 text-[9px] uppercase tracking-[0.24em] text-gold-soft backdrop-blur-sm">
                    {img.category}
                  </span>
                </div>

                <div className="flex items-end justify-between px-2 pt-5 pb-1">
                  <div>
                    <h3 className="font-serif text-2xl text-charcoal transition-colors group-hover:text-maroon">
                      {img.title}
                    </h3>
                    {img.caption && (
                      <p className="mt-1 text-[13px] text-charcoal/65">
                        {img.caption}
                      </p>
                    )}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-gold-deep">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <p className="mt-12 text-center text-[12px] tracking-[0.06em] text-charcoal/55">
          Additional categories (Performances, Art, College Life, Achievements)
          appear automatically as new photographs are added to the portfolio
          manifest.
        </p>
      </div>

      <Lightbox
        items={lightboxItems}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(next) => setLightboxIdx(next)}
      />
    </section>
  );
}
