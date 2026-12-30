"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { LotusDivider } from "./HeritageMotif";

const ease = [0.22, 1, 0.36, 1] as const;

export function Contact() {
  const { contact, personal } = portfolioConfig;
  const { email, linkedin, github, instagram, resumeUrl } = contact.links;

  const activeLinks = [
    email
      ? {
          label: "Email",
          href: `mailto:${email}`,
          value: email,
          icon: Mail,
          external: false,
        }
      : null,
    linkedin
      ? {
          label: "LinkedIn",
          href: linkedin,
          value: "sri-vyshnavi",
          icon: Linkedin,
          external: true,
        }
      : null,
    github
      ? {
          label: "GitHub",
          href: github,
          value: "View code & projects",
          icon: Github,
          external: true,
        }
      : null,
    instagram
      ? {
          label: "Instagram • Dance Page",
          href: instagram,
          value: "@_itsvysh_",
          icon: Instagram,
          external: true,
        }
      : null,
    resumeUrl
      ? {
          label: "Resume",
          href: resumeUrl,
          value: "Download CV",
          icon: Download,
          external: true,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-maroon py-28 sm:py-36 text-ivory"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(212,175,119,0.12),transparent_60%)]"
      />
      <div className="heritage-lattice pointer-events-none absolute inset-0 opacity-65" />

      <div className="relative mx-auto max-w-[1100px] px-6 sm:px-10 lg:px-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease }}
        >
          <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
            Connect &amp; Collaborate
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.06] text-ivory">
            {contact.headline}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[15.5px] leading-[1.85] text-ivory/80">
            {contact.description}
          </p>
        </motion.div>

        <LotusDivider className="mx-auto my-12 max-w-sm" color="#D4AF77" />

        {/* Active Verified Links */}
        {activeLinks.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease }}
            className="mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {activeLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between border border-gold/40 bg-maroon-deep/60 px-6 py-5 text-left transition-all duration-300 hover:border-gold hover:bg-maroon-deep"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 items-center justify-center border border-gold/40 text-gold transition group-hover:bg-gold group-hover:text-maroon-deep">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-gold-soft">
                        {item.label}
                      </p>
                      <p className="mt-0.5 font-serif text-lg text-ivory">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-gold/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold" />
                </a>
              );
            })}
          </motion.div>
        ) : (
          /* Clean, honest state when no contact links are configured yet — zero fake buttons or fabricated emails */
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease }}
            className="mx-auto max-w-xl border border-gold/40 bg-maroon-deep/55 px-8 py-9 backdrop-blur-sm"
          >
            <p className="font-serif italic text-2xl text-gold-soft">
              Direct contact links coming soon.
            </p>
            <p className="mt-3 text-[13.5px] leading-[1.78] text-ivory/75">
              Email, LinkedIn, GitHub, Instagram, and Resume links can be
              activated anytime inside{" "}
              <code className="border border-gold/30 bg-maroon/70 px-1.5 py-0.5 text-[12px] text-gold-soft">
                src/config/portfolio.ts
              </code>
              . No placeholder contact details are displayed.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <a
                href="#home"
                className="border border-gold/55 px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-ivory transition hover:bg-gold hover:text-maroon-deep"
              >
                Back to Top
              </a>
              <a
                href="#gallery"
                className="border border-ivory/25 px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-ivory/85 transition hover:border-gold hover:text-gold-soft"
              >
                View Gallery
              </a>
            </div>
          </motion.div>
        )}

        <p className="mt-12 text-[11px] uppercase tracking-[0.26em] text-rose/75">
          {personal.fullName} &bull; {personal.college}
        </p>
      </div>
    </section>
  );
}
