"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { primaryAssets } from "@/config/images";
import { CornerOrnament } from "./HeritageMotif";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const accentY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const fadeContent = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  const { personal } = portfolioConfig;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden bg-ivory paper-grain pt-28 pb-16 lg:pt-32 lg:pb-20 flex flex-col justify-between"
    >
      {/* Subtle architectural vertical rule on wide viewports */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 left-[54%] w-px bg-gold/25"
      />
      {/* Whisper-soft rose glow behind portrait zone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[560px] w-[520px] rounded-full bg-rose/20 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-[1400px] flex-1 px-6 sm:px-10 lg:px-14 flex items-center">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT EDITORIAL COLUMN */}
          <motion.div
            style={{ opacity: fadeContent }}
            className="relative z-10 lg:col-span-6 xl:col-span-6"
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="flex items-center gap-3.5"
            >
              <span className="h-px w-8 bg-gold-deep" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-maroon">
                {personal.greeting}
              </span>
            </motion.div>

            {/* Full Name */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease }}
              className="mt-4"
            >
              <h1 className="font-serif text-[clamp(3rem,6.2vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.015em] text-charcoal">
                {personal.displayFirst}
                <span className="block text-maroon">{personal.displayLast}</span>
              </h1>
            </motion.div>

            {/* Role Line */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease }}
              className="mt-5 text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.2em] text-gold-deep"
            >
              {personal.roleLine}
            </motion.p>

            {/* Primary Editorial Concept */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28, ease }}
              className="mt-8 border-l-2 border-gold pl-5"
            >
              <p className="font-serif italic text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.15] text-maroon">
                {personal.concept}
              </p>
              <p className="mt-2 text-[12px] tracking-[0.08em] text-charcoal/65">
                {personal.tagline}
              </p>
            </motion.div>

            {/* Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.36, ease }}
              className="mt-7 max-w-[520px] text-[15px] leading-[1.82] text-charcoal/80"
            >
              {personal.heroDescription}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.46, ease }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#identities"
                className="group inline-flex items-center gap-3 bg-maroon px-7 py-4 text-[12px] font-medium uppercase tracking-[0.2em] text-ivory transition-all duration-300 hover:bg-maroon-deep hover:shadow-[0_12px_30px_rgba(64,15,32,0.22)]"
              >
                Explore My Journey
                <ArrowRight className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#kuchipudi"
                className="group inline-flex items-center gap-2.5 border border-maroon/30 bg-transparent px-7 py-4 text-[12px] font-medium uppercase tracking-[0.2em] text-maroon transition-all duration-300 hover:border-maroon hover:bg-maroon/5"
              >
                View My Portfolio
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            {/* Quiet Fact Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.6 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-gold/30 pt-6"
            >
              <div>
                <p className="font-serif text-2xl font-medium text-maroon leading-none">
                  13 Years
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-charcoal/60">
                  Kuchipudi Classical Dance
                </p>
              </div>
              <span className="hidden sm:block h-8 w-px bg-gold/35" aria-hidden="true" />
              <div>
                <p className="font-serif text-2xl font-medium text-maroon leading-none">
                  3rd Year
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-charcoal/60">
                  B.Tech CSE • VRSEC
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT EDITORIAL SPLIT PORTRAIT COMPOSITION */}
          <div className="relative lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[490px] lg:max-w-[540px]">
              {/* Decorative thin antique gold offset frame */}
              <motion.div
                initial={{ opacity: 0, x: 14, y: 14 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 1.0, delay: 0.25, ease }}
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-3 bottom-6 left-6 border border-gold/55"
              />

              {/* Primary Hero Portrait (classical Kuchipudi portrait) */}
              <motion.div
                style={{ y: portraitY }}
                initial={{ clipPath: "inset(100% 0% 0% 0%)", opacity: 0.6 }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
                transition={{ duration: 1.15, delay: 0.12, ease }}
                className="relative aspect-[1440/1354] sm:aspect-[4/4.3] w-full overflow-hidden bg-maroon-deep shadow-[0_28px_70px_rgba(21,21,21,0.16)]"
              >
                <Image
                  src={primaryAssets.kuchipudiPortrait.src}
                  alt={primaryAssets.kuchipudiPortrait.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 44vw"
                  className="object-cover transition-transform duration-1000 hover:scale-[1.025]"
                  style={{ objectPosition: "50% 15%" }}
                />
                {/* Very subtle bottom vignette for caption legibility */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal/55 via-charcoal/15 to-transparent"
                />
                <CornerOrnament className="absolute right-3.5 top-3.5 rotate-90 opacity-85" color="#D4AF77" />
                <div className="absolute bottom-4 right-5 flex flex-col items-end text-right text-ivory">
                  <p className="text-[9px] uppercase tracking-[0.26em] text-gold-soft">
                    Kuchipudi &bull; 13 Years
                  </p>
                  <p className="font-serif italic text-base leading-tight">
                    {personal.fullName}
                  </p>
                </div>
              </motion.div>

              {/* Floating secondary casual personal portrait preview */}
              <motion.a
                href="#about"
                style={{ y: accentY }}
                initial={{ opacity: 0, y: 32, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.95, delay: 0.52, ease }}
                aria-label="Jump to About Me section"
                className="group absolute -bottom-10 -left-4 sm:-left-10 w-[144px] sm:w-[178px] bg-ivory p-2 shadow-[0_20px_50px_rgba(64,15,32,0.22)] border border-gold/50 transition-transform duration-500 hover:-translate-y-1.5"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-ivory-warm">
                  <Image
                    src={primaryAssets.personalPortrait.src}
                    alt={primaryAssets.personalPortrait.alt}
                    fill
                    sizes="(max-width: 640px) 150px, 180px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{
                      objectPosition: "50% 42%",
                    }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between px-1 pb-0.5">
                  <span className="font-serif italic text-xs sm:text-sm text-maroon">
                    Portrait
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.18em] text-gold-deep">
                    About
                  </span>
                </div>
              </motion.a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.8 }}
        className="relative mx-auto mt-14 lg:mt-6 flex w-full max-w-[1400px] items-center justify-between px-6 sm:px-10 lg:px-14"
      >
        <a
          href="#identities"
          className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-charcoal/60 transition-colors hover:text-maroon"
        >
          <span className="relative flex h-8 w-[1px] overflow-hidden bg-gold/35">
            <motion.span
              animate={{ y: ["-100%", "100%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-x-0 h-1/2 bg-maroon"
            />
          </span>
          Scroll to discover
        </a>

        <p className="hidden sm:block text-[10px] uppercase tracking-[0.24em] text-charcoal/45">
          Engineer &bull; Dancer &bull; Artist
        </p>
      </motion.div>
    </section>
  );
}
