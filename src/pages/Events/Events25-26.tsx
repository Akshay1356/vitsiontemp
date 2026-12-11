import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, Calendar, Users } from "lucide-react";
import MagicBento from "@/components/MagicBento";
import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import SectionHeader from "@/components/editorial/SectionHeader";
import {
  CINEMA_EASE,
  DURATION_REVEAL,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import eventsData from "@/data/events.json";

type EventItem = {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  poster: string;
  color: string;
  galleryImages?: string[];
  date?: string;
  participants?: string;
  row?: string;
};

const eventItems = eventsData as EventItem[];

function formatEventDate(dateStr?: string) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function Events25_26() {
  const [showBento, setShowBento] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  useEffect(() => {
    if (!showBento) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowBento(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showBento]);

  const handleEventClick = (event: EventItem) => {
    setSelectedEvent(event);
    setShowBento(true);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#0A0A0A] text-[#F2EEE8] overflow-x-hidden">
      <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-60" />

      {/* Slide-over Event Dossier Drawer */}
      <div
        className={`fixed inset-0 z-[2000] bg-black/75 backdrop-blur-sm transition-opacity duration-300 ease-cinema ${
          showBento ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setShowBento(false)}
      />

      <div
        className={`fixed top-0 right-0 h-full w-full md:w-[82vw] lg:w-[62vw] z-[2001] bg-[#0A0A0A] border-l border-[var(--border-hairline)] transform transition-transform duration-500 ease-cinema ${
          showBento ? "translate-x-0" : "translate-x-full"
        } overflow-hidden`}
      >
        <button
          type="button"
          onClick={() => setShowBento(false)}
          aria-label="Close event dossier"
          className="absolute top-5 right-5 z-50 p-2.5 bg-[#141414] hover:bg-[#B92A2A] border border-[var(--border-hairline-strong)] text-[#F2EEE8] transition-colors duration-250"
        >
          <X size={20} />
        </button>

        <div className="h-full overflow-y-auto p-4 md:p-10 flex items-start justify-center">
          {selectedEvent && (
            <MagicBento
              textAutoHide={true}
              enableStars={false}
              enableSpotlight={true}
              enableBorderGlow={true}
              enableTilt={false}
              enableMagnetism={false}
              clickEffect={false}
              spotlightRadius={260}
              particleCount={8}
              glowColor="185, 42, 42"
              // @ts-expect-error MagicBento props are JS-typed
              teamworkImage={selectedEvent.poster}
              galleryImages={selectedEvent.galleryImages}
              title={selectedEvent.title}
              description={selectedEvent.longDescription || selectedEvent.description}
              // @ts-expect-error MagicBento props are JS-typed
              date={formatEventDate(selectedEvent.date) || selectedEvent.date}
              // @ts-expect-error MagicBento props are JS-typed
              participants={selectedEvent.participants}
            />
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-24">
        <EditorialPageHeader
          eyebrow="SEASON 2025–26 ARCHIVE"
          title="EVENTS"
          subtitle="Workshops, film screenings, pitching competitions, and campus cinema experiences from the 2025–26 academic year."
          showBack
          backTo="/events"
        />

        <SectionHeader
          label={`ALL RECORDED SESSIONS (${eventItems.length})`}
          className="mb-10"
        />

        {/* Editorial Contact-Sheet Poster Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {eventItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: DURATION_REVEAL,
                delay: Math.min((idx % 4) * 0.08, 0.24),
                ease: CINEMA_EASE,
              }}
              onClick={() => handleEventClick(item)}
              className="group cursor-pointer bg-[#141414] border border-[var(--border-hairline)] hover:border-[#B92A2A]/75 transition-colors duration-300 ease-cinema flex flex-col"
            >
              {/* Poster */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0A0A0A] border-b border-[var(--border-hairline)]">
                <img
                  src={item.poster}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-450 ease-cinema group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
                <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#0A0A0A]/85 border border-[var(--border-hairline)] text-[10px] font-semibold tracking-[0.2em] text-[#F2EEE8]">
                  #{String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Metadata */}
              <div className="p-5 flex flex-col flex-grow gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B5AFA6]">
                  {item.date && (
                    <span className="inline-flex items-center gap-1.5 text-[#B92A2A]">
                      <Calendar className="w-3 h-3" />
                      {formatEventDate(item.date)}
                    </span>
                  )}
                  {item.participants && (
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {item.participants}
                    </span>
                  )}
                </div>

                <h3 className="font-editorial-serif text-lg font-semibold text-[#F2EEE8] leading-snug transition-transform duration-300 ease-cinema group-hover:-translate-y-[3px]">
                  {item.title}
                </h3>

                <p className="text-xs text-[#B5AFA6]/90 font-light leading-relaxed line-clamp-2 mt-auto">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
