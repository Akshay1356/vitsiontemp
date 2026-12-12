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
 * Curated photographic spread mixing asymmetric landscape/portrait plates and
 * intentional negative space, numbered with restrained muted-gold indices.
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

  const displayed = variant === "preview" ? stills.slice(0, 6) : stills;

  // Deterministic asymmetric grid span cycle so layout breathes like an editorial contact sheet
  const getLayoutClasses = (idx: number) => {
    const pattern = idx % 6;
    if (pattern === 0) return "md:col-span-7 aspect-[16/10]";
    if (pattern === 1) return "md:col-span-5 md:mt-10 aspect-[4/5]";
    if (pattern === 2) return "md:col-span-4 aspect-[4/5]";
    if (pattern === 3) return "md:col-span-5 md:col-start-6 aspect-[16/11]";
    if (pattern === 4) return "md:col-span-6 aspect-[3/2]";
    return "md:col-span-4 md:col-start-9 md:-mt-6 aspect-[4/5]";
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-10 items-start">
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
            className={`group cursor-pointer ${getLayoutClasses(idx)}`}
            onClick={() => setSelectedIdx(idx)}
          >
            <div className="relative w-full h-full overflow-hidden bg-cinema-surface border border-[var(--border-hairline)] group-hover:border-cinema-violet/70 transition-colors duration-300 ease-cinema">
              <img
                src={item.img}
                alt={`VITSION gallery moment ${item.frameCode}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-cinema-purple/0 group-hover:bg-cinema-purple/15 transition-colors duration-300 pointer-events-none" />
            </div>

            <figcaption className="flex items-center justify-between pt-2.5 text-[10px] font-semibold tracking-[0.26em] uppercase">
              <span className="text-cinema-gold">{item.frameCode}</span>
              <span className="text-cinema-muted group-hover:text-cinema-ink transition-colors duration-250">
                OPEN FRAME &rarr;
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
