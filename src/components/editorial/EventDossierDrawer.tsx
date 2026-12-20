import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar, Users, X } from "lucide-react";
import { CINEMA_EASE, DURATION_FAST } from "@/lib/motion";
import { parseEventDate, type VitsionEvent } from "@/lib/vitsionData";

interface EventDossierDrawerProps {
  event: VitsionEvent | null;
  onClose: () => void;
}

/**
 * Editorial event dossier slide-over replacing MagicBento with a clean publication layout.
 */
const EventDossierDrawer = ({ event, onClose }: EventDossierDrawerProps) => {
  useEffect(() => {
    if (!event) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [event, onClose]);

  const parsed = parseEventDate(event?.date);
  const stills = [event?.poster, ...(event?.galleryImages || [])].filter(Boolean) as string[];

  return (
    <AnimatePresence>
      {event && (
        <>
          <motion.div
            key="dossier-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION_FAST, ease: CINEMA_EASE }}
            onClick={onClose}
            className="fixed inset-0 z-[2000] bg-black/80 backdrop-blur-sm"
          />

          <motion.aside
            key="dossier-panel"
            role="dialog"
            aria-modal="true"
            aria-label={event.title}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: CINEMA_EASE }}
            className="fixed top-0 right-0 h-full w-full md:w-[82vw] lg:w-[58vw] z-[2001] bg-cinema-canvas border-l border-[var(--border-hairline)] overflow-y-auto"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-10 py-5 bg-cinema-canvas/95 backdrop-blur-md border-b border-[var(--border-hairline)]">
              <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
                EVENT DOSSIER
              </span>
              <div className="flex items-center gap-3">
                <Link
                  to={`/events/2025-26/${event.id}`}
                  onClick={onClose}
                  className="text-[10px] font-semibold tracking-[0.22em] uppercase text-cinema-muted hover:text-cinema-gold inline-flex items-center gap-1 transition-colors duration-250"
                >
                  <span>FULL PAGE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close event dossier"
                  className="w-9 h-9 border border-[var(--border-hairline-strong)] bg-cinema-surface hover:border-cinema-violet hover:bg-cinema-purple/25 text-cinema-ink flex items-center justify-center transition-colors duration-250"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-10 space-y-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-5 text-[11px] font-semibold tracking-[0.22em] uppercase">
                  {parsed.formatted && (
                    <span className="inline-flex items-center gap-2 text-cinema-gold">
                      <Calendar className="w-3.5 h-3.5" />
                      {parsed.formatted}
                    </span>
                  )}
                  {event.participants && (
                    <span className="inline-flex items-center gap-2 text-cinema-muted">
                      <Users className="w-3.5 h-3.5 text-cinema-violet" />
                      {event.participants} Participants
                    </span>
                  )}
                </div>

                <h2 className="font-editorial-display italic font-black uppercase text-4xl sm:text-5xl leading-[0.88] text-cinema-ink">
                  {event.title}
                </h2>
                <p className="font-editorial-serif italic text-lg text-cinema-ink/85">
                  {event.description}
                </p>
              </div>

              <div className="h-px bg-[var(--border-hairline)]" />

              <p className="text-sm sm:text-base text-cinema-muted font-light leading-relaxed whitespace-pre-line">
                {event.longDescription || event.description}
              </p>

              {/* Photographic Archive Strip */}
              {stills.length > 0 && (
                <div className="space-y-4 pt-2">
                  <span className="block text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
                    EVENT ARCHIVE STILLS ({stills.length})
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {stills.map((img, i) => (
                      <div
                        key={`${img}-${i}`}
                        className={`bg-cinema-surface border border-[var(--border-hairline)] overflow-hidden ${
                          i === 0 ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/3]"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${event.title} frame ${i + 1}`}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default EventDossierDrawer;
