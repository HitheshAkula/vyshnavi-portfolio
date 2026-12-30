"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Download,
  ExternalLink,
  FolderGit2,
  Award,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { primaryAssets } from "@/config/images";

const ease = [0.22, 1, 0.36, 1] as const;

export function Technology() {
  const { technology, personal, contact } = portfolioConfig;
  const hasSkills = technology.skills.length > 0;
  const hasProjects = technology.projects.length > 0;
  const hasRepos = technology.repositories.length > 0;
  const hasCerts = technology.certifications.length > 0;
  const hasResume = Boolean(contact.links.resumeUrl);

  return (
    <section
      id="technology"
      className="relative bg-ivory py-24 sm:py-32 border-t border-gold/25 overflow-hidden"
    >
      <div className="editorial-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Top Split Header */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3.5">
              <Code2 className="h-4 w-4 text-maroon" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-maroon">
                Technology &amp; Engineering
              </span>
            </div>

            <h2 className="mt-4 font-serif text-[clamp(2.3rem,4.6vw,4rem)] font-normal leading-[1.06] text-charcoal">
              {technology.headline}
            </h2>

            <p className="mt-6 max-w-2xl text-[15.5px] leading-[1.85] text-charcoal/80">
              {technology.intro}
            </p>

            {/* Foundational verified pillars */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3 border-t border-charcoal/15 pt-8">
              {technology.pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: 0.08 * i, ease }}
                >
                  <span className="font-serif italic text-xl text-gold-deep">
                    {pillar.number}.
                  </span>
                  <h3 className="mt-2 font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-charcoal">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.7] text-charcoal/70">
                    {pillar.text}
                  </p>
                </motion.div>
              ))}
            </div>

            {hasResume && (
              <div className="mt-9">
                <a
                  href={contact.links.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 border border-charcoal bg-charcoal px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] text-ivory transition hover:bg-maroon hover:border-maroon"
                >
                  <Download className="h-3.5 w-3.5 text-gold" />
                  Download Resume
                </a>
              </div>
            )}
          </motion.div>

          {/* Architectural Editorial Desk Visual */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.12, ease }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[460px]">
              <div
                aria-hidden="true"
                className="absolute -right-4 -bottom-4 left-8 top-8 border border-charcoal/20"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-gold/35 bg-charcoal shadow-[0_24px_60px_rgba(21,21,21,0.12)]">
                <Image
                  src={primaryAssets.engineerEditorial.src}
                  alt={primaryAssets.engineerEditorial.alt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  className="object-cover"
                  style={{ objectPosition: primaryAssets.engineerEditorial.objectPosition }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal/75 to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-ivory">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.24em] text-gold-soft">
                      {personal.currentYear} B.Tech CSE
                    </p>
                    <p className="mt-0.5 font-serif text-lg leading-snug">
                      {personal.college}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Dynamic Technical Skills (hidden gracefully when empty) */}
        {hasSkills && (
          <div className="mt-20 border-t border-gold/30 pt-14">
            <h3 className="font-serif text-3xl text-charcoal">
              Technical Capabilities
            </h3>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {technology.skills.map((group) => (
                <div
                  key={group.category}
                  className="border border-gold/35 bg-ivory-warm p-7"
                >
                  <p className="text-[11px] uppercase tracking-[0.22em] text-maroon font-medium">
                    {group.category}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="border border-charcoal/15 bg-ivory px-3 py-1.5 text-[12px] text-charcoal"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Dynamic Projects Grid (hidden gracefully when empty) */}
        {hasProjects && (
          <div className="mt-20 border-t border-gold/30 pt-14">
            <h3 className="font-serif text-3xl text-charcoal">
              Selected Projects
            </h3>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {technology.projects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden border border-gold/35 bg-ivory transition-all duration-300 hover:border-maroon hover:shadow-[0_18px_45px_rgba(21,21,21,0.08)]"
                >
                  {project.thumbnail && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory-warm">
                      <Image
                        src={project.thumbnail}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 92vw, 45vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-gold-deep">
                      <span>{project.category ?? "Project"}</span>
                      {project.year && <span>{project.year}</span>}
                    </div>
                    <h4 className="mt-2 font-serif text-2xl text-charcoal group-hover:text-maroon">
                      {project.title}
                    </h4>
                    <p className="mt-3 text-[14px] leading-[1.75] text-charcoal/75">
                      {project.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-gold/40 bg-ivory-warm px-2.5 py-1 text-[11px] text-charcoal/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex items-center gap-5 pt-6 border-t border-gold/25 mt-6">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-maroon hover:text-charcoal"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" />
                          Source
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-maroon hover:text-charcoal"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Dynamic Repositories (hidden gracefully when empty) */}
        {hasRepos && (
          <div className="mt-20 border-t border-gold/30 pt-14">
            <h3 className="font-serif text-3xl text-charcoal">
              GitHub Repositories
            </h3>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {technology.repositories.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between border border-charcoal/15 bg-ivory-warm p-6 transition hover:border-maroon"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-xl text-charcoal group-hover:text-maroon">
                        {repo.name}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-gold-deep" />
                    </div>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-charcoal/75">
                      {repo.description}
                    </p>
                  </div>
                  {repo.language && (
                    <span className="mt-5 text-[10px] uppercase tracking-[0.2em] text-gold-deep">
                      {repo.language}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Dynamic Technical Certifications (hidden gracefully when empty) */}
        {hasCerts && (
          <div className="mt-20 border-t border-gold/30 pt-14">
            <h3 className="font-serif text-3xl text-charcoal flex items-center gap-3">
              <Award className="h-5 w-5 text-maroon" />
              Technical Certifications
            </h3>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {technology.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="border border-gold/35 bg-ivory-warm p-6"
                >
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold-deep">
                    {cert.issuer}
                  </p>
                  <h4 className="mt-1.5 font-serif text-xl text-charcoal">
                    {cert.title}
                  </h4>
                  {cert.date && (
                    <p className="mt-1 text-xs text-charcoal/60">{cert.date}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Minimal Editorial Curated Status Notice when dynamic engineering entries haven't been added yet */}
        {!hasSkills && !hasProjects && !hasRepos && !hasCerts && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease }}
            className="mt-16 flex flex-col items-start justify-between gap-6 border border-gold/40 bg-ivory-warm p-8 sm:flex-row sm:items-center sm:p-10"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-gold-deep">
                Portfolio Archive &bull; In Progress
              </p>
              <p className="mt-2 font-serif text-2xl text-charcoal">
                Verified projects, skills &amp; repositories will be showcased
                here as they are added.
              </p>
              <p className="mt-1.5 text-[13.5px] text-charcoal/65">
                This portfolio deliberately avoids placeholder skills or
                unverified project claims.
              </p>
            </div>
            <a
              href="#contact"
              className="shrink-0 inline-flex items-center gap-2 border border-maroon/40 px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-maroon transition hover:bg-maroon hover:text-ivory"
            >
              Get in Touch
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}
