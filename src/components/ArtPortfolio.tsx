"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Maximize2, Palette } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { primaryAssets } from "@/config/images";
import { Lightbox, type LightboxItem } from "./Lightbox";

const ease = [0.22, 1, 0.36, 1] as const;

export function ArtPortfolio() {
  const { art } = portfolioConfig;
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const hasArtworks = art.artworks.length > 0;

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(
        art.artworks
          .map((a) => a.category)
          .filter((c): c is string => Boolean(c))
      )
    );
    return unique.length > 1 ? ["All", ...unique] : [];
  }, [art.artworks]);

  const filteredArtworks = useMemo(() => {
    if (selectedCategory === "All") return art.artworks;
    return art.artworks.filter((a) => a.category === selectedCategory);
  }, [art.artworks, selectedCategory]);

  const lightboxItems: LightboxItem[] = filteredArtworks.map((a) => ({
    id: a.id,
    src: a.image,
    alt: a.alt,
    title: a.title,
    caption: [a.medium, a.year, a.description].filter(Boolean).join(" • "),
    category: a.category ?? "Original Artwork",
  }));

  return (
    <section
      id="art"
      className="relative bg-ivory paper-grain py-24 sm:py-32 border-t border-gold/25 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-3">
              <Palette className="h-4 w-4 text-maroon" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-maroon">
                Creative Atelier
              </span>
            </div>
            <h2 className="mt-4 font-serif text-[clamp(2.3rem,4.5vw,3.9rem)] font-normal leading-[1.06] text-charcoal">
              {art.headline}
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-[1.82] text-charcoal/75">
            {art.description}
          </p>
        </motion.div>

        {/* Category Filters (shown only when sufficient categorised artwork exists) */}
        {hasArtworks && categories.length > 0 && (
          <div className="mt-10 flex flex-wrap items-center gap-3 border-b border-gold/30 pb-5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition ${
                  selectedCategory === cat
                    ? "bg-maroon text-ivory"
                    : "border border-gold/40 text-charcoal/75 hover:border-maroon hover:text-maroon"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Original Artwork Masonry Exhibition */}
        {hasArtworks ? (
          <div className="mt-12 columns-1 gap-7 sm:columns-2 lg:columns-3 space-y-7">
            {filteredArtworks.map((work, idx) => (
              <motion.button
                key={work.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: (idx % 3) * 0.08, ease }}
                className="group relative block w-full break-inside-avoid overflow-hidden border border-gold/35 bg-ivory-warm p-3 text-left transition hover:border-maroon hover:shadow-[0_20px_50px_rgba(64,15,32,0.12)]"
              >
                <div className="relative overflow-hidden bg-ivory">
                  <Image
                    src={work.image}
                    alt={work.alt}
                    width={work.width}
                    height={work.height}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                    className="h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-ivory/90 text-maroon opacity-0 transition group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="mt-3.5 px-1 pb-1">
                  <h3 className="font-serif text-xl text-charcoal group-hover:text-maroon">
                    {work.title}
                  </h3>
                  {(work.medium || work.year) && (
                    <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-gold-deep">
                      {[work.medium, work.year].filter(Boolean).join(" • ")}
                    </p>
                  )}
                  {work.description && (
                    <p className="mt-2 text-[13px] leading-relaxed text-charcoal/70">
                      {work.description}
                    </p>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          /* Museum-grade Atelier State (never misrepresents AI art as her original work) */
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease }}
            className="mt-14 grid grid-cols-1 items-center gap-10 border border-gold/40 bg-ivory-warm p-7 sm:p-10 lg:grid-cols-12 lg:p-12"
          >
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-gold/40 bg-ivory">
                <Image
                  src={primaryAssets.artistEditorial.src}
                  alt={primaryAssets.artistEditorial.alt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 36vw"
                  className="object-cover"
                  style={{
                    objectPosition: primaryAssets.artistEditorial.objectPosition,
                  }}
                />
                <span className="absolute left-4 top-4 bg-ivory/90 px-3 py-1 text-[9px] uppercase tracking-[0.22em] text-maroon backdrop-blur-sm">
                  Atelier Mood &bull; Editorial
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-6">
              <p className="text-[10px] uppercase tracking-[0.26em] text-gold-deep">
                Original Exhibition Coming Soon
              </p>
              <h3 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.12] text-charcoal">
                Reserved exclusively for{" "}
                <span className="italic text-maroon">
                  original works of art.
                </span>
              </h3>
              <p className="mt-5 max-w-xl text-[15px] leading-[1.85] text-charcoal/78">
                To preserve complete artistic authenticity, no generated or
                stock artwork is displayed as Bitra Sri Vyshnavi&apos;s own
                creation. As soon as original paintings, sketches, or studies
                are placed in{" "}
                <code className="bg-ivory px-1.5 py-0.5 text-[13px] text-maroon border border-gold/35">
                  public/images/art/
                </code>{" "}
                and registered in the portfolio config, they will automatically
                render here in a museum-grade masonry gallery with fullscreen
                lightbox viewing.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-gold/35 pt-6 text-[11px] uppercase tracking-[0.2em] text-charcoal/65">
                <span>Original Proportions Preserved</span>
                <span className="hidden sm:inline text-gold">&bull;</span>
                <span>Keyboard Lightbox</span>
                <span className="hidden sm:inline text-gold">&bull;</span>
                <span>Category Filters</span>
              </div>
            </div>
          </motion.div>
        )}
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
