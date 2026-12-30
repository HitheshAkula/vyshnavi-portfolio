"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { GraduationCap } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

const ease = [0.22, 1, 0.36, 1] as const;

export function Education() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="education"
      className="relative bg-ivory-warm py-24 sm:py-32 border-t border-gold/25 overflow-hidden"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-14">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease }}
          className="text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-maroon">
            Academic Foundation
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.3rem,4.4vw,3.7rem)] font-normal leading-[1.08] text-charcoal">
            Education <span className="italic text-maroon">Journey.</span>
          </h2>
          <div className="mx-auto mt-6 gold-hairline w-40" />
        </motion.div>

        {/* Animated Vertical Timeline */}
        <div ref={containerRef} className="relative mt-16 sm:mt-20">
          {/* Track line */}
          <div
            aria-hidden="true"
            className="absolute left-[19px] top-2 bottom-2 w-px bg-gold/30 md:left-1/2 md:-translate-x-1/2"
          />
          {/* Animated gold progress line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute left-[19px] top-2 bottom-2 w-[1.5px] origin-top bg-maroon md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 sm:space-y-16">
            {portfolioConfig.education.map((edu, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={edu.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12 items-start"
                >
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-[10px] top-7 z-10 flex h-5 w-5 items-center justify-center rounded-full border border-gold bg-ivory md:left-1/2 md:-translate-x-1/2"
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        index === 0 ? "bg-maroon" : "bg-gold"
                      }`}
                    />
                  </div>

                  {/* Content Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 26, x: isLeft ? -16 : 16 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.8, delay: 0.08 * index, ease }}
                    className={`pl-12 md:pl-0 ${
                      isLeft
                        ? "md:col-start-1 md:pr-6 md:text-right"
                        : "md:col-start-2 md:pl-6 md:text-left"
                    }`}
                  >
                    <article
                      className={`group relative border bg-ivory p-7 sm:p-9 transition-all duration-500 hover:border-gold hover:shadow-[0_18px_45px_rgba(64,15,32,0.08)] ${
                        index === 0
                          ? "border-maroon/35"
                          : "border-gold/35"
                      }`}
                    >
                      <div
                        className={`flex items-center gap-2.5 ${
                          isLeft ? "md:justify-end" : "md:justify-start"
                        }`}
                      >
                        <GraduationCap className="h-3.5 w-3.5 text-gold-deep" />
                        <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-deep">
                          {edu.stage}
                        </span>
                      </div>

                      <h3 className="mt-3 font-serif text-2xl sm:text-[26px] font-medium leading-[1.2] text-charcoal transition-colors group-hover:text-maroon">
                        {edu.institution}
                      </h3>

                      <p className="mt-2.5 text-[14px] font-medium text-maroon">
                        {edu.program}
                      </p>

                      <div
                        className={`mt-4 inline-flex items-center border px-3 py-1 text-[10px] uppercase tracking-[0.2em] ${
                          index === 0
                            ? "border-maroon/30 bg-maroon/5 text-maroon"
                            : "border-gold/40 bg-ivory-warm text-charcoal/70"
                        }`}
                      >
                        {edu.status}
                      </div>

                      <p className="mt-4 text-[14px] leading-[1.78] text-charcoal/75">
                        {edu.description}
                      </p>
                    </article>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
