import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import {
  CINEMA_EASE,
  DURATION_FAST,
  DURATION_REVEAL,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import "./Masonry.css";

interface MasonryProps {
  items: { id: string; img: string; height: number; url?: string }[];
  ease?: string;
  duration?: number;
  stagger?: number;
  animateFrom?: string;
  scaleOnHover?: boolean;
  hoverScale?: number;
  blurToFocus?: boolean;
  colorShiftOnHover?: boolean;
}

const Masonry = ({
  items,
  scaleOnHover = true,
  hoverScale = 1.02,
}: MasonryProps) => {
  const [selectedItem, setSelectedItem] = useState<{ id: string; img: string } | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem]);

  return (
    <>
      <div
        className="masonry-grid pb-16"
        style={{ "--hover-scale": hoverScale } as CSSProperties}
      >
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: DURATION_REVEAL,
              delay: Math.min((idx % 4) * 0.08, 0.24),
              ease: CINEMA_EASE,
            }}
            className={`masonry-item group ${scaleOnHover ? "masonry-item--zoom" : ""}`}
            onClick={() => setSelectedItem(item)}
          >
            <div className="masonry-clipper">
              <div className="overflow-hidden bg-cinema-canvas">
                <img
                  src={item.img}
                  alt={`VITSION archive still ${idx + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="masonry-img"
                />
              </div>
              <div className="flex items-center justify-between px-1 pt-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-cinema-muted/80 group-hover:text-cinema-ink transition-colors duration-250">
                <span>FRAME {String(idx + 1).padStart(2, "0")}</span>
                <span className="text-cinema-gold opacity-0 group-hover:opacity-100 transition-opacity duration-250">
                  OPEN STILL
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION_FAST, ease: CINEMA_EASE }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm cursor-zoom-out p-4"
            onClick={() => setSelectedItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery still preview"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 p-2.5 bg-cinema-surface hover:bg-cinema-purple hover:border-cinema-violet text-cinema-ink border border-[var(--border-hairline-strong)] transition-colors duration-250"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: DURATION_FAST, ease: CINEMA_EASE }}
              className="relative max-w-[90vw] max-h-[88vh] bg-cinema-surface border border-[var(--border-hairline-strong)] p-2"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedItem.img}
                alt="Selected archive still"
                decoding="async"
                className="w-full h-full object-contain max-h-[82vh]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Masonry;
