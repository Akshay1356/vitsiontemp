import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { X } from "lucide-react";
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
  hoverScale = 1.03,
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
          <div
            key={item.id}
            className={`masonry-item group ${scaleOnHover ? "masonry-item--zoom" : ""}`}
            onClick={() => setSelectedItem(item)}
          >
            <div className="masonry-clipper">
              <div className="overflow-hidden bg-[#0A0A0A]">
                <img
                  src={item.img}
                  alt={`VITSION archive still ${idx + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="masonry-img"
                />
              </div>
              <div className="flex items-center justify-between px-1 pt-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#B5AFA6]/75 group-hover:text-[#F2EEE8] transition-colors">
                <span>FRAME {String(idx + 1).padStart(2, "0")}</span>
                <span className="text-[#B92A2A] opacity-0 group-hover:opacity-100 transition-opacity">
                  OPEN STILL
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedItem && (
        <div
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
            className="absolute top-4 right-4 p-2.5 bg-[#141414] hover:bg-[#B92A2A] text-[#F2EEE8] border border-[var(--border-hairline-strong)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="relative max-w-[90vw] max-h-[88vh] bg-[#141414] border border-[var(--border-hairline-strong)] p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedItem.img}
              alt="Selected archive still"
              decoding="async"
              className="w-full h-full object-contain max-h-[82vh]"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Masonry;
