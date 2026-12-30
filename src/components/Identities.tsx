"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { primaryAssets } from "@/config/images";
import { LotusDivider } from "./HeritageMotif";

const ease = [0.22, 1, 0.36, 1] as const;

export function Identities() {
  return (
    <section
      id="identities"
      className="relative bg-charcoal py-24 sm:py-32 text-ivory overflow-hidden"
    >
      <div className="heritage-lattice pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
              A Tripartite World
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.3rem,4.5vw,3.8rem)] font-normal leading-[1.06] text-ivory">
              Three Identities,{" "}
              <span className="italic text-gold-soft">One Harmony.</span>
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-[1.8] text-ivory/65">
            Analytical precision, classical storytelling, and imaginative craft —
            each discipline quietly enriches the others.
          </p>
        </motion.div>

        <LotusDivider className="my-12" color="#D4AF77" />

        {/* Three Editorial Panels */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8">
          {portfolioConfig.identities.map((identity, index) => {
            const asset = primaryAssets[identity.imageKey];
            const isCenter = index === 1;

            return (
              <motion.a
                key={identity.id}
                href={identity.href}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, delay: index * 0.12, ease }}
                className={`group relative flex flex-col overflow-hidden border transition-all duration-500 ${
                  isCenter
                    ? "border-gold/55 bg-maroon-deep md:-translate-y-4"
                    : "border-ivory/15 bg-charcoal-soft hover:border-gold/50"
                }`}
              >
                {/* Image Frame */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal">
                  <Image
                    src={asset.src}
                    alt={asset.alt}
                    fill
                    sizes="(max-width: 768px) 92vw, 31vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
                    style={{ objectPosition: asset.objectPosition }}
                  />
                  {/* Gradient scrim for luxury legibility */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isCenter
                        ? "bg-gradient-to-t from-maroon-deep via-maroon-deep/25 to-transparent"
                        : "bg-gradient-to-t from-charcoal-soft via-charcoal/20 to-transparent"
                    }`}
                  />

                  {/* Index badge */}
                  <div className="absolute left-5 top-5 flex items-center gap-2.5">
                    <span className="border border-gold/55 bg-charcoal/55 px-2.5 py-1 text-[10px] tracking-[0.24em] text-gold backdrop-blur-sm">
                      {identity.index}
                    </span>
                    {identity.isIllustrative && (
                      <span className="bg-charcoal/55 px-2 py-1 text-[9px] uppercase tracking-[0.18em] text-ivory/75 backdrop-blur-sm">
                        Editorial Aesthetic
                      </span>
                    )}
                  </div>
                </div>

                {/* Editorial Copy */}
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                      {identity.subtitle}
                    </p>
                    <h3 className="mt-2 font-serif text-3xl font-normal text-ivory transition-colors group-hover:text-gold-soft">
                      {identity.label}
                    </h3>
                    <p className="mt-4 text-[14px] leading-[1.78] text-ivory/72">
                      {identity.description}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-gold/20 pt-5">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-gold-soft transition-colors group-hover:text-ivory">
                      {identity.cta}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center border border-gold/40 text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-maroon-deep">
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
