import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { CINEMA_EASE, DURATION_FAST } from "@/lib/motion";

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  images: string[];
}

const EventModal: React.FC<EventModalProps> = ({ isOpen, onClose, title, images }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-8 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION_FAST, ease: CINEMA_EASE }}
            onClick={onClose}
            className="absolute inset-0 bg-black/88 backdrop-blur-sm cursor-pointer"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: DURATION_FAST, ease: CINEMA_EASE }}
            className="relative w-[95vw] max-w-6xl max-h-[92vh] bg-cinema-surface border border-[var(--border-hairline-strong)] overflow-hidden shadow-2xl flex flex-col pointer-events-auto"
          >
            <div className="flex items-center justify-between p-5 sm:p-7 border-b border-[var(--border-hairline)] bg-cinema-canvas shrink-0">
              <div className="min-w-0">
                <span className="block text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold mb-1">
                  EVENT DETAILS &amp; RULES
                </span>
                <h2 className="font-editorial-display italic font-black uppercase text-2xl sm:text-3xl text-cinema-ink truncate">
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-10 h-10 bg-cinema-surface border border-[var(--border-hairline-strong)] flex items-center justify-center hover:bg-cinema-purple hover:border-cinema-violet transition-colors duration-250 text-cinema-ink shrink-0 ml-4"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-7 bg-cinema-canvas">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                {images.map((img, idx) => (
                  <div
                    key={idx}
                    className="w-full flex justify-center bg-cinema-surface border border-[var(--border-hairline)] p-2"
                  >
                    <img
                      src={img}
                      alt={`${title} detail ${idx + 1}`}
                      className="w-full h-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EventModal;
