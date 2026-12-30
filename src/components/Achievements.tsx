"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { Award, ExternalLink, Maximize2 } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { Lightbox, type LightboxItem } from "./Lightbox";

const ease = [0.22, 1, 0.36, 1] as const;

export function Achievements() {
  const { achievements } = portfolioConfig;
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Per specification: hide this section entirely until verified achievements/certificates are supplied.
  if (achievements.length === 0) {
    return null;
  }

  const viewableItems: LightboxItem[] = achievements
    .filter((a): a is typeof a & { image: string } => Boolean(a.image))
    .map((a) => ({
      id: a.id,
      src: a.image,
      alt: `${a.title} issued by ${a.issuer}`,
      title: a.title,
      caption: [a.issuer, a.date, a.description].filter(Boolean).join(" • "),
      category: a.category,
    }));

  return (
    <section
      id="achievements"
      className="relative bg-ivory-warm py-24 sm:py-32 border-t border-gold/25"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease }}
          className="text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-maroon">
            Honours &amp; Credentials
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.3rem,4.4vw,3.7rem)] font-normal text-charcoal">
            Achievements &amp;{" "}
            <span className="italic text-maroon">Certificates.</span>
          </h2>
          <div className="mx-auto mt-6 gold-hairline w-40" />
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, idx) => {
            const viewIndex = item.image
              ? viewableItems.findIndex((v) => v.id === item.id)
              : -1;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: (idx % 3) * 0.08, ease }}
                className="group flex flex-col border border-gold/35 bg-ivory p-6 transition hover:border-maroon"
              >
                {item.image && (
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(viewIndex)}
                    aria-label={`View certificate: ${item.title}`}
                    className="relative mb-5 aspect-[4/3] w-full overflow-hidden border border-gold/25 bg-ivory-warm"
                  >
                    <Image
                      src={item.image}
                      alt={`${item.title} certificate`}
                      fill
                      sizes="(max-width: 768px) 92vw, 30vw"
                      className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center bg-ivory/90 text-maroon opacity-0 transition group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>
                )}

                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-gold-deep">
                  <Award className="h-3.5 w-3.5" />
                  <span>{item.category}</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-maroon">
                  {item.issuer}
                </p>
                {item.date && (
                  <p className="mt-1 text-[12px] text-charcoal/55">
                    {item.date}
                  </p>
                )}
                {item.description && (
                  <p className="mt-3 text-[13.5px] leading-relaxed text-charcoal/75">
                    {item.description}
                  </p>
                )}
                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto pt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-maroon hover:text-charcoal"
                  >
                    Verify Credential
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>

      <Lightbox
        items={viewableItems}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(next) => setLightboxIdx(next)}
      />
    </section>
  );
}
