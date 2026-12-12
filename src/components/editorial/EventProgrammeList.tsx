import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CINEMA_EASE, DURATION_REVEAL, VIEWPORT_ONCE } from "@/lib/motion";
import { parseEventDate, type VitsionEvent } from "@/lib/vitsionData";

interface EventProgrammeListProps {
  events: VitsionEvent[];
  onSelectEvent?: (event: VitsionEvent) => void;
  linkToDetailPage?: boolean;
}

/**
 * Editorial event timeline / festival programme rows with left date numeral,
 * center title & description, hover thumbnail preview, and subtle purple hover tint.
 */
const EventProgrammeList = ({
  events,
  onSelectEvent,
  linkToDetailPage = true,
}: EventProgrammeListProps) => {
  return (
    <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
      {events.map((ev, idx) => {
        const parsed = parseEventDate(ev.date);
        const rowContent = (
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-8 py-6 sm:py-7 px-3 sm:px-5 transition-colors duration-300 ease-cinema group-hover:bg-cinema-purple/15">
            {/* Left: Large Date Numeral */}
            <div className="md:col-span-3 flex items-baseline gap-3">
              <span className="font-editorial-display italic font-black text-3xl sm:text-4xl leading-none text-cinema-ink tabular-nums">
                {parsed.day} {parsed.month}
              </span>
              {parsed.year && (
                <span className="text-[10px] font-semibold tracking-[0.24em] uppercase text-cinema-gold">
                  {parsed.year}
                </span>
              )}
            </div>

            {/* Center: Title & Real Metadata */}
            <div className="md:col-span-6 space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold tracking-[0.22em] uppercase text-cinema-gold">
                <span>SESSION #{String(idx + 1).padStart(2, "0")}</span>
                {ev.participants && (
                  <span className="text-cinema-muted">/ {ev.participants} PARTICIPANTS</span>
                )}
              </div>
              <h3 className="font-editorial-serif text-xl sm:text-2xl font-semibold text-cinema-ink leading-snug group-hover:translate-x-1 transition-transform duration-300 ease-cinema">
                {ev.title}
              </h3>
              <p className="text-xs sm:text-sm text-cinema-muted font-light line-clamp-1">
                {ev.description}
              </p>
            </div>

            {/* Right: Poster Preview + Arrow */}
            <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-5">
              <div className="w-16 h-12 overflow-hidden border border-[var(--border-hairline)] bg-cinema-surface shrink-0 opacity-80 group-hover:opacity-100 group-hover:border-cinema-violet/70 transition-all duration-300">
                <img
                  src={ev.poster}
                  alt={ev.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-450 ease-cinema group-hover:scale-[1.04]"
                />
              </div>
              <ArrowRight className="w-4 h-4 text-cinema-muted group-hover:text-cinema-gold group-hover:translate-x-1.5 transition-all duration-250 ease-cinema shrink-0" />
            </div>
          </div>
        );

        return (
          <motion.div
            key={ev.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: DURATION_REVEAL,
              delay: Math.min(idx * 0.04, 0.2),
              ease: CINEMA_EASE,
            }}
          >
            {onSelectEvent ? (
              <button
                type="button"
                onClick={() => onSelectEvent(ev)}
                className="group block w-full text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cinema-violet"
              >
                {rowContent}
              </button>
            ) : linkToDetailPage ? (
              <Link
                to={`/events/2025-26/${ev.id}`}
                className="group block w-full text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cinema-violet"
              >
                {rowContent}
              </Link>
            ) : (
              rowContent
            )}
          </motion.div>
        );
      })}
    </div>
  );
};

export default EventProgrammeList;
