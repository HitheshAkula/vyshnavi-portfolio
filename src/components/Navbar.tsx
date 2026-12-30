"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = portfolioConfig.navigation.map((n) => n.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ivory/95 backdrop-blur-md border-b border-gold/30 py-3.5 shadow-[0_8px_30px_rgba(21,21,21,0.05)]"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Personal Monogram */}
          <a
            href="#home"
            className="group flex items-center gap-3.5"
            aria-label={`${portfolioConfig.personal.fullName} — Home`}
          >
            <span
              className={`relative flex h-10 w-10 items-center justify-center border transition-colors duration-300 ${
                scrolled
                  ? "border-maroon/40 bg-maroon text-ivory"
                  : "border-gold/70 bg-maroon/80 text-ivory"
              }`}
            >
              <span className="font-serif text-[12px] tracking-[0.22em] pl-[0.22em]">
                {portfolioConfig.personal.monogram}
              </span>
            </span>
            <div className="hidden sm:flex flex-col leading-none">
              <span
                className={`font-serif text-[17px] font-medium tracking-[0.04em] transition-colors ${
                  scrolled ? "text-charcoal" : "text-charcoal lg:text-charcoal"
                }`}
              >
                {portfolioConfig.personal.fullName}
              </span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.26em] text-gold-deep">
                Logic &amp; Grace
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-7"
          >
            {portfolioConfig.navigation.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeId === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isActive
                      ? "text-maroon font-semibold"
                      : scrolled
                      ? "text-charcoal/70 hover:text-maroon"
                      : "text-charcoal/80 hover:text-maroon"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1px] bg-gold"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Medium screen condensed links + CTA */}
          <div className="hidden lg:flex xl:hidden items-center gap-5">
            {portfolioConfig.navigation
              .filter((i) =>
                ["About", "Education", "Technology", "Kuchipudi", "Gallery", "Contact"].includes(
                  i.label
                )
              )
              .map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    activeId === item.href.replace("#", "")
                      ? "text-maroon font-semibold"
                      : "text-charcoal/75 hover:text-maroon"
                  }`}
                >
                  {item.label}
                </a>
              ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex xl:hidden h-10 w-10 items-center justify-center border border-maroon/25 bg-ivory/85 text-maroon backdrop-blur-sm transition hover:border-gold hover:bg-maroon hover:text-ivory"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] bg-maroon-deep text-ivory xl:hidden"
          >
            <div className="heritage-lattice absolute inset-0 pointer-events-none" />
            <div className="relative flex h-full flex-col justify-between px-8 py-8">
              <div className="flex items-center justify-between border-b border-gold/25 pb-5">
                <span className="font-serif text-lg tracking-[0.22em] text-gold">
                  {portfolioConfig.personal.monogram}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center border border-gold/40 text-ivory transition hover:bg-gold hover:text-maroon-deep"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-3 py-8"
              >
                {portfolioConfig.navigation.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.05 * idx,
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex items-baseline gap-4 border-b border-gold/10 py-2.5"
                  >
                    <span className="font-sans text-[11px] tracking-[0.2em] text-gold/70">
                      0{idx + 1}
                    </span>
                    <span className="font-serif text-3xl font-normal tracking-[0.02em] text-ivory transition-transform group-hover:translate-x-2 group-hover:text-gold-soft">
                      {item.label}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <div className="border-t border-gold/25 pt-5">
                <p className="font-serif italic text-base text-gold-soft">
                  {portfolioConfig.personal.concept}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-rose/80">
                  {portfolioConfig.footer.pillars}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
