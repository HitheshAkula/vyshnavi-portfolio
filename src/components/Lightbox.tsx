"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption?: string;
  category?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const isOpen = index !== null && items[index] !== undefined;
  const activeItem = isOpen ? items[index] : null;
  const hasMultiple = items.length > 1;

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && hasMultiple && index !== null) {
        onNavigate((index + 1) % items.length);
      } else if (e.key === "ArrowLeft" && hasMultiple && index !== null) {
        onNavigate((index - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, hasMultiple, index, items.length, onClose, onNavigate]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !hasMultiple || index === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 50) {
      if (delta < 0) {
        onNavigate((index + 1) % items.length);
      } else {
        onNavigate((index - 1 + items.length) % items.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {isOpen && activeItem && index !== null && (
        <motion.div
          key="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-between bg-charcoal/95 p-5 sm:p-8 backdrop-blur-md"
        >
          {/* Top bar */}
          <div
            className="flex w-full max-w-[1400px] items-center justify-between text-ivory"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              {activeItem.category && (
                <span className="border border-gold/45 px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] text-gold">
                  {activeItem.category}
                </span>
              )}
              <span className="text-[11px] tracking-[0.2em] text-ivory/65">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close fullscreen viewer"
              className="flex h-10 w-10 items-center justify-center border border-gold/45 text-ivory transition hover:bg-gold hover:text-charcoal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Main Image Stage */}
          <div
            className="relative my-4 flex w-full max-w-[1200px] flex-1 items-center justify-center min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {hasMultiple && (
              <button
                type="button"
                onClick={() =>
                  onNavigate((index - 1 + items.length) % items.length)
                }
                aria-label="Previous image"
                className="absolute left-0 sm:left-2 z-10 flex h-11 w-11 items-center justify-center border border-gold/40 bg-charcoal/70 text-ivory transition hover:bg-gold hover:text-charcoal"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.img
                key={activeItem.id}
                src={activeItem.src}
                alt={activeItem.alt}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-[72vh] w-auto max-w-[calc(100%-1rem)] sm:max-w-[calc(100%-7rem)] object-contain border border-gold/25 shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
              />
            </AnimatePresence>

            {hasMultiple && (
              <button
                type="button"
                onClick={() => onNavigate((index + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-0 sm:right-2 z-10 flex h-11 w-11 items-center justify-center border border-gold/40 bg-charcoal/70 text-ivory transition hover:bg-gold hover:text-charcoal"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Caption bar */}
          <div
            className="w-full max-w-[780px] text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-xl sm:text-2xl text-ivory">
              {activeItem.title}
            </h3>
            {activeItem.caption && (
              <p className="mt-1.5 text-[13px] leading-relaxed text-rose/85">
                {activeItem.caption}
              </p>
            )}
            {hasMultiple && (
              <p className="mt-2.5 text-[10px] uppercase tracking-[0.22em] text-ivory/40">
                Use arrow keys or swipe to browse &bull; Esc to close
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
