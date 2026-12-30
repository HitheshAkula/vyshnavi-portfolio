"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight, Instagram, Maximize2 } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { primaryAssets } from "@/config/images";
import {
  CornerOrnament,
  LotusDivider,
  MandalaWatermark,
  TempleArchFrame,
} from "./HeritageMotif";
import { Lightbox, type LightboxItem } from "./Lightbox";

const ease = [0.22, 1, 0.36, 1] as const;

export function KuchipudiExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const mainPhotoY = useTransform(scrollYProgress, [0, 1], [-24, 34]);
  const ghungrooY = useTransform(scrollYProgress, [0, 1], [36, -32]);
  const mandalaRotate = useTransform(scrollYProgress, [0, 1], [0, 22]);

  const { kuchipudi } = portfolioConfig;

  const danceLightboxItems: LightboxItem[] = [
    {
      id: primaryAssets.kuchipudiPortrait.id,
      src: primaryAssets.kuchipudiPortrait.src,
      alt: primaryAssets.kuchipudiPortrait.alt,
      title: primaryAssets.kuchipudiPortrait.title,
      caption: primaryAssets.kuchipudiPortrait.caption,
      category: "Kuchipudi",
    },
    {
      id: primaryAssets.kuchipudiGhungroo.id,
      src: primaryAssets.kuchipudiGhungroo.src,
      alt: primaryAssets.kuchipudiGhungroo.alt,
      title: primaryAssets.kuchipudiGhungroo.title,
      caption: primaryAssets.kuchipudiGhungroo.caption,
      category: "Editorial Still-Life",
    },
  ];

  return (
    <section
      id="kuchipudi"
      ref={sectionRef}
      className="relative overflow-hidden bg-maroon-deep py-28 sm:py-36 text-ivory"
    >
      {/* Atmospheric layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(90,24,48,0.85),rgba(42,8,20,1)_68%)]"
      />
      <div className="heritage-lattice pointer-events-none absolute inset-0 opacity-75" />

      {/* Rotating subtle mandala watermark */}
      <motion.div
        style={{ rotate: mandalaRotate }}
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 w-[560px] h-[560px] opacity-65"
      >
        <MandalaWatermark className="h-full w-full" />
      </motion.div>

      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Top Temple Arch Accent */}
        <TempleArchFrame className="mx-auto w-full max-w-md opacity-80" color="#D4AF77" />

        {/* Signature Heading */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease }}
          className="mt-8 text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
            Signature Experience &bull; Classical Dance
          </p>
          <h2 className="mx-auto mt-4 max-w-4xl font-serif text-[clamp(2.6rem,5.4vw,4.8rem)] font-normal leading-[1.03] text-ivory">
            {kuchipudi.headline}
          </h2>
          <p className="mx-auto mt-7 max-w-2xl font-serif italic text-[clamp(1.25rem,2.1vw,1.65rem)] leading-[1.5] text-gold-soft">
            “{kuchipudi.quote}”
          </p>
        </motion.div>

        <LotusDivider className="mx-auto my-14 max-w-xl" color="#D4AF77" />

        {/* Main Cinematic Composition */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Authentic Iconic Kuchipudi Portrait */}
          <motion.div
            style={{ y: mainPhotoY }}
            className="lg:col-span-7"
          >
            <motion.button
              type="button"
              onClick={() => setLightboxIdx(0)}
              initial={{ clipPath: "inset(12% 0% 12% 0%)", opacity: 0.4 }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.15, ease }}
              aria-label="View Kuchipudi portrait fullscreen"
              className="group relative block w-full overflow-hidden border border-gold/55 bg-charcoal p-2.5 sm:p-3.5 text-left shadow-[0_32px_90px_rgba(0,0,0,0.45)] transition hover:border-gold"
            >
              <div className="relative aspect-[1440/1354] w-full overflow-hidden bg-charcoal">
                <Image
                  src={primaryAssets.kuchipudiPortrait.src}
                  alt={primaryAssets.kuchipudiPortrait.alt}
                  fill
                  sizes="(max-width: 1024px) 94vw, 56vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.035]"
                  style={{
                    objectPosition: primaryAssets.kuchipudiPortrait.objectPosition,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-maroon-deep/70 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-60"
                />

                <CornerOrnament className="absolute left-3.5 top-3.5" color="#D4AF77" />
                <CornerOrnament
                  className="absolute right-3.5 top-3.5 rotate-90"
                  color="#D4AF77"
                />
                <CornerOrnament
                  className="absolute bottom-3.5 left-3.5 -rotate-90"
                  color="#D4AF77"
                />

                <span className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center border border-gold/65 bg-maroon-deep/70 text-gold backdrop-blur-sm transition group-hover:bg-gold group-hover:text-maroon-deep">
                  <Maximize2 className="h-4 w-4" />
                </span>

                <div className="absolute bottom-4 left-5 right-16">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-gold-soft">
                    Original Portrait
                  </p>
                  <p className="mt-1 font-serif text-xl sm:text-2xl text-ivory">
                    {primaryAssets.kuchipudiPortrait.title}
                  </p>
                </div>
              </div>
            </motion.button>
          </motion.div>

          {/* Editorial Narrative + Ghungroo Still-Life */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease }}
            >
              <div className="flex items-baseline gap-4">
                <span className="font-display text-6xl sm:text-7xl font-normal leading-none text-gold">
                  13
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-gold-soft">
                    Years of Continuous
                  </p>
                  <p className="font-serif text-2xl text-ivory">
                    Kuchipudi Dedication
                  </p>
                </div>
              </div>

              <div className="my-6 h-px w-full bg-gold/30" />

              <p className="text-[15.5px] leading-[1.88] text-ivory/82">
                {kuchipudi.description}
              </p>

              {/* Three classical principles */}
              <div className="mt-8 space-y-5">
                {kuchipudi.pillars.map((pillar, i) => (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: 0.1 * i, ease }}
                    className="border-l border-gold/55 pl-5"
                  >
                    <p className="font-serif italic text-lg text-gold-soft">
                      {pillar.sanskrit} —{" "}
                      <span className="not-italic text-ivory">
                        {pillar.title}
                      </span>
                    </p>
                    <p className="mt-1 text-[13.5px] leading-[1.7] text-ivory/72">
                      {pillar.text}
                    </p>
                  </motion.div>
                ))}
              </div>

              {portfolioConfig.contact.links.instagram && (
                <a
                  href={portfolioConfig.contact.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-8 inline-flex items-center gap-3 border border-gold/50 bg-maroon/60 px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-ivory transition hover:border-gold hover:bg-gold hover:text-maroon-deep"
                >
                  <Instagram className="h-3.5 w-3.5 text-gold transition group-hover:text-maroon-deep" />
                  <span>Follow Dance Page &bull; @_itsvysh_</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold/80 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-maroon-deep" />
                </a>
              )}
            </motion.div>

            {/* Macro Ghungroo Editorial Frame */}
            <motion.button
              type="button"
              onClick={() => setLightboxIdx(1)}
              style={{ y: ghungrooY }}
              aria-label="View brass ghungroo still-life fullscreen"
              className="group relative flex items-center gap-5 border border-gold/40 bg-maroon/70 p-3 text-left transition hover:border-gold"
            >
              <div className="relative h-28 w-24 shrink-0 overflow-hidden">
                <Image
                  src={primaryAssets.kuchipudiGhungroo.src}
                  alt={primaryAssets.kuchipudiGhungroo.alt}
                  fill
                  sizes="120px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{
                    objectPosition: primaryAssets.kuchipudiGhungroo.objectPosition,
                  }}
                />
              </div>
              <div className="flex-1 pr-2">
                <p className="text-[9px] uppercase tracking-[0.24em] text-gold">
                  Heritage Detail &bull; Editorial
                </p>
                <p className="mt-1 font-serif text-xl text-ivory">
                  Ghungroo &amp; Zari Silk
                </p>
                <p className="mt-1 text-[12px] text-rose/80">
                  Tap to inspect in fullscreen
                </p>
              </div>
              <Maximize2 className="mr-2 h-4 w-4 shrink-0 text-gold/75 transition group-hover:text-gold" />
            </motion.button>
          </div>
        </div>

        {/* Dynamic Configurable Stage Performances (hidden when empty) */}
        {kuchipudi.performances.length > 0 && (
          <div className="mt-24 border-t border-gold/30 pt-14">
            <h3 className="font-serif text-3xl text-ivory">
              Stage Performances
            </h3>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {kuchipudi.performances.map((perf) => (
                <div
                  key={perf.id}
                  className="border border-gold/30 bg-maroon/50 p-6"
                >
                  {perf.date && (
                    <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                      {perf.date}
                    </p>
                  )}
                  <h4 className="mt-1.5 font-serif text-2xl text-ivory">
                    {perf.title}
                  </h4>
                  {perf.venue && (
                    <p className="mt-1 text-[13px] text-rose/90">{perf.venue}</p>
                  )}
                  {perf.description && (
                    <p className="mt-3 text-[13.5px] leading-relaxed text-ivory/75">
                      {perf.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Dynamic Dance Achievements (hidden when empty) */}
        {kuchipudi.achievements.length > 0 && (
          <div className="mt-16 border-t border-gold/30 pt-12">
            <h3 className="font-serif text-3xl text-ivory">
              Dance Achievements
            </h3>
            <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {kuchipudi.achievements.map((item) => (
                <li
                  key={item}
                  className="border-l border-gold pl-4 text-[14.5px] text-ivory/85"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <Lightbox
        items={danceLightboxItems}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(next) => setLightboxIdx(next)}
      />
    </section>
  );
}
