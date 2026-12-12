import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { CINEMA_EASE, DURATION_FAST, DURATION_REVEAL, VIEWPORT_ONCE } from "@/lib/motion";
import type { GalleryStill } from "@/lib/vitsionData";

interface EditorialGalleryWallProps {
  stills: GalleryStill[];
  variant?: "preview" | "full";
}

/**
 * Art-directed scattered "photo explosion" across dark negative space:
 * Varied sizes, controlled overlaps, subtle <= 2deg tilts, and gold frame indices.
 */
const EditorialGalleryWall = ({ stills, variant = "full" }: EditorialGalleryWallProps) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowRight") setSelectedIdx((prev) => (prev === null ? null : (prev + 1) % stills.length));
      if (e.key === "ArrowLeft")
        setSelectedIdx((prev) => (prev === null ? null : (prev - 1 + stills.length) % stills.length));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIdx, stills.length]);

  const displayed = variant === "preview" ? stills.slice(0, 7) : stills;

  // Deliberate non-uniform positioning with empty negative space and max 2deg tilt
  const getExplosionPlacement = (idx: number) => {
    const slot = idx % 7;
    if (slot === 0) return "md:col-span-6 md:col-start-1 -rotate-1 aspect-[16/10] z-10";
    if (slot === 1) return "md:col-span-4 md:col-start-8 md:mt-16 rotate-2 aspect-[4/5] z-20";
    if (slot === 2) return "md:col-span-4 md:col-start-4 md:-mt-12 -rotate-2 aspect-square z-30";
    if (slot === 3) return "md:col-span-5 md:col-start-8 md:mt-6 rotate-1 aspect-[16/11] z-10";
    if (slot === 4) return "md:col-span-3 md:col-start-1 md:-mt-8 rotate-2 aspect-[3/4] z-20";
    if (slot === 5) return "md:col-span-5 md:col-start-5 md:mt-10 -rotate-1 aspect-[16/9] z-20";
    return "md:col-span-4 md:col-start-9 md:-mt-10 -rotate-2 aspect-[4/3] z-30";
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-12 items-start py-4">
        {displayed.map((item, idx) => (
          <motion.figure
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: DURATION_REVEAL,
              delay: Math.min((idx % 3) * 0.08, 0.24),
              ease: CINEMA_EASE,
            }}
            onClick={() => setSelectedIdx(idx)}
            className={`group cursor-pointer relative ${getExplosionPlacement(idx)}`}
          >
            <div className="relative w-full h-full overflow-hidden bg-cinema-surface border border-[var(--border-hairline)] group-hover:border-cinema-violet/70 shadow-[0_24px_60px_rgba(0,0,0,0.75)] transition-colors duration-300 ease-cinema">
              <img
                src={item.img}
                alt={`VITSION gallery still ${item.frameCode}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center transition-transform duration-450 ease-cinema group-hover:scale-[1.025]"
              />
              <div className="absolute inset-0 bg-cinema-purple/0 group-hover:bg-cinema-purple/18 transition-colors duration-300 pointer-events-none" />
            </div>

            <figcaption className="flex items-center justify-between pt-2.5 text-[9px] font-semibold tracking-[0.28em] uppercase">
              <span className="text-cinema-gold">{item.frameCode}</span>
              <span className="text-cinema-muted opacity-70 group-hover:opacity-100 group-hover:text-cinema-ink transition-all duration-250">
                STILL
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {selectedIdx !== null && displayed[selectedIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION_FAST, ease: CINEMA_EASE }}
            onClick={() => setSelectedIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery still preview"
            className="fixed inset-0 z-[9999] bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              aria-label="Close image preview"
              className="absolute top-5 right-5 p-2.5 bg-cinema-surface border border-[var(--border-hairline-strong)] hover:border-cinema-violet hover:bg-cinema-purple/25 text-cinema-ink transition-colors duration-250"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIdx((selectedIdx - 1 + displayed.length) % displayed.length);
              }}
              aria-label="Previous image"
              className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 p-3 bg-cinema-surface/90 border border-[var(--border-hairline-strong)] hover:border-cinema-gold text-cinema-ink transition-colors duration-250"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={displayed[selectedIdx].id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: DURATION_FAST, ease: CINEMA_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[88vw] max-h-[85vh] flex flex-col gap-3"
            >
              <div className="bg-cinema-surface border border-[var(--border-hairline-strong)] p-2">
                <img
                  src={displayed[selectedIdx].img}
                  alt={displayed[selectedIdx].frameCode}
                  className="max-h-[76vh] w-auto object-contain mx-auto"
                />
              </div>
              <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.26em] uppercase px-1">
                <span className="text-cinema-gold">{displayed[selectedIdx].frameCode}</span>
                <span className="text-cinema-muted">
                  {selectedIdx + 1} / {displayed.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIdx((selectedIdx + 1) % displayed.length);
              }}
              aria-label="Next image"
              className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 p-3 bg-cinema-surface/90 border border-[var(--border-hairline-strong)] hover:border-cinema-gold text-cinema-ink transition-colors duration-250"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default EditorialGalleryWall;
