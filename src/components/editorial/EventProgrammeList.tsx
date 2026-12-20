import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CINEMA_EASE, DURATION_FAST, DURATION_REVEAL, VIEWPORT_ONCE } from "@/lib/motion";
import { parseEventDate, type VitsionEvent } from "@/lib/vitsionData";

interface EventProgrammeListProps {
  events: VitsionEvent[];
  onSelectEvent?: (event: VitsionEvent) => void;
  linkToDetailPage?: boolean;
}

/**
 * Giant Programme Board:
 * Full-width open typographic rows (`DD.MM` gold numeral, oversized event title,
 * VIT CHENNAI tag, arrow) with deep-purple hover wash and floating poster preview.
 */
const EventProgrammeList = ({
  events,
  onSelectEvent,
  linkToDetailPage = true,
}: EventProgrammeListProps) => {
  const [hoveredEvent, setHoveredEvent] = useState<VitsionEvent | null>(null);

  return (
    <div className="relative" onMouseLeave={() => setHoveredEvent(null)}>
      {/* Floating Poster Preview on Desktop Hover */}
      <AnimatePresence>
        {hoveredEvent && (
          <motion.div
            key={hoveredEvent.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: DURATION_FAST, ease: CINEMA_EASE }}
            aria-hidden="true"
            className="hidden lg:block pointer-events-none fixed right-16 top-1/2 -translate-y-1/2 w-60 xl:w-72 aspect-[3/4] z-30 overflow-hidden border border-cinema-violet/60 bg-cinema-surface shadow-[0_30px_70px_rgba(0,0,0,0.85)]"
          >
            <img
              src={hoveredEvent.poster}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cinema-canvas/85 via-cinema-purple/15 to-transparent" />
            <span className="absolute bottom-3 left-3 text-[9px] font-semibold tracking-[0.26em] uppercase text-cinema-gold">
              VIT CHENNAI
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
        {events.map((ev, idx) => {
          const parsed = parseEventDate(ev.date);
          const dateNum =
            ev.date && ev.date.includes("-")
              ? `${parsed.day}.${ev.date.split("-")[1]}`
              : parsed.day;

          const rowInner = (
            <div className="group py-7 sm:py-9 px-2 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8 transition-colors duration-300 ease-cinema hover:bg-cinema-purple/22">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-10 min-w-0">
                {/* Gold Numeric Date + Thin Rule */}
                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-sm sm:text-base font-semibold tracking-[0.2em] text-cinema-gold tabular-nums">
                    {dateNum}
                  </span>
                  <span className="w-10 sm:w-14 h-[1px] bg-cinema-gold/45 group-hover:w-20 group-hover:bg-cinema-gold transition-all duration-300" />
                </div>

                {/* Large Editorial Title */}
                <div className="space-y-1 min-w-0">
                  <h3 className="font-editorial-display italic font-black uppercase text-[clamp(2rem,4.8vw,4.2rem)] leading-[0.88] tracking-[-0.015em] text-cinema-ink group-hover:translate-x-1.5 transition-transform duration-300 ease-cinema">
                    {ev.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold tracking-[0.26em] uppercase text-cinema-muted">
                    <span>VIT CHENNAI</span>
                    {ev.participants && (
                      <span className="text-cinema-gold/80">/ {ev.participants} ATTENDED</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-4 shrink-0">
                <ArrowRight className="w-5 h-5 text-cinema-muted group-hover:text-cinema-gold group-hover:translate-x-1.5 transition-all duration-250 ease-cinema" />
              </div>
            </div>
          );

          return (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: DURATION_REVEAL,
                delay: Math.min(idx * 0.04, 0.2),
                ease: CINEMA_EASE,
              }}
              onMouseEnter={() => setHoveredEvent(ev)}
              onFocus={() => setHoveredEvent(ev)}
            >
              {onSelectEvent ? (
                <button
                  type="button"
                  onClick={() => onSelectEvent(ev)}
                  className="block w-full text-left focus-visible:outline-none focus-visible:bg-cinema-purple/20"
                >
                  {rowInner}
                </button>
              ) : linkToDetailPage ? (
                <Link
                  to={`/events/2025-26/${ev.id}`}
                  className="block w-full text-left focus-visible:outline-none focus-visible:bg-cinema-purple/20"
                >
                  {rowInner}
                </Link>
              ) : (
                rowInner
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default EventProgrammeList;
