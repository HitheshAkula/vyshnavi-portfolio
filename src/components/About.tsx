"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio";
import { primaryAssets } from "@/config/images";
import { CornerOrnament } from "./HeritageMotif";

const ease = [0.22, 1, 0.36, 1] as const;

export function About() {
  const { about, personal } = portfolioConfig;

  return (
    <section
      id="about"
      className="relative bg-ivory paper-grain py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease }}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[460px]">
              {/* Subtle solid maroon backing plate */}
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 right-10 top-10 bg-maroon/95"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-gold/40 bg-ivory-warm shadow-[0_24px_60px_rgba(21,21,21,0.12)]">
                <Image
                  src={primaryAssets.personalPortrait.src}
                  alt={primaryAssets.personalPortrait.alt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 38vw"
                  className="object-cover"
                  style={{ objectPosition: primaryAssets.personalPortrait.objectPosition }}
                />
                <CornerOrnament className="absolute right-3 top-3 rotate-90" color="#FAF6EF" />
              </div>

              {/* Prominent 13+ Years Highlight Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 16 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, delay: 0.25, ease }}
                className="relative sm:absolute sm:-bottom-8 sm:-right-8 mt-5 sm:mt-0 border border-gold/60 bg-maroon px-7 py-6 text-ivory shadow-[0_20px_50px_rgba(64,15,32,0.28)] sm:max-w-[235px]"
              >
                <p className="font-display text-5xl font-normal leading-none text-gold">
                  {about.highlightNumber}
                </p>
                <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-ivory">
                  {about.highlightLabel}
                </p>
                <p className="mt-2 text-[12px] leading-[1.55] text-rose/90">
                  {about.highlightCaption}
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Editorial Biography Column */}
          <div className="lg:col-span-7 lg:pl-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease }}
            >
              <div className="flex items-center gap-3.5">
                <span className="h-px w-8 bg-gold-deep" />
                <span className="text-[11px] uppercase tracking-[0.28em] text-maroon">
                  About Me
                </span>
              </div>

              <h2 className="mt-4 font-serif text-[clamp(2.3rem,4.4vw,3.6rem)] font-normal leading-[1.08] text-charcoal">
                {about.heading}
              </h2>
            </motion.div>

            {/* Biography Paragraphs */}
            <div className="mt-8 space-y-5 text-[15.5px] leading-[1.88] text-charcoal/82">
              {about.paragraphs.map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: 0.08 * i, ease }}
                  className={
                    i === 0
                      ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:leading-[0.85] first-letter:text-maroon"
                      : ""
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Italic Serif Pull Quote */}
            <motion.blockquote
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="mt-10 border-l-2 border-gold pl-6 py-1"
            >
              <p className="font-serif italic text-[clamp(1.35rem,2.3vw,1.8rem)] leading-[1.4] text-maroon">
                “{about.pullQuote}”
              </p>
            </motion.blockquote>

            {/* Quick Verified Profile Metadata */}
            <motion.dl
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.28 }}
              className="mt-10 grid grid-cols-1 gap-6 border-t border-gold/35 pt-7 sm:grid-cols-3"
            >
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-gold-deep">
                  Full Name
                </dt>
                <dd className="mt-1.5 font-serif text-lg text-charcoal">
                  {personal.fullName}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-gold-deep">
                  Academic Focus
                </dt>
                <dd className="mt-1.5 font-serif text-lg text-charcoal">
                  {personal.currentYear} B.Tech CSE
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-gold-deep">
                  Classical Art Form
                </dt>
                <dd className="mt-1.5 font-serif text-lg text-charcoal">
                  Kuchipudi ({personal.danceExperienceYears} Years)
                </dd>
              </div>
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  );
}
