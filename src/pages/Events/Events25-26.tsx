import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import SectionHeader from "@/components/editorial/SectionHeader";
import EventProgrammeList from "@/components/editorial/EventProgrammeList";
import EventDossierDrawer from "@/components/editorial/EventDossierDrawer";
import { CINEMA_EASE, DURATION_REVEAL, VIEWPORT_ONCE } from "@/lib/motion";
import { parseEventDate, vitsionEvents, type VitsionEvent } from "@/lib/vitsionData";

export default function Events25_26() {
  const [viewMode, setViewMode] = useState<"programme" | "posters">("programme");
  const [selectedEvent, setSelectedEvent] = useState<VitsionEvent | null>(null);

  const sortedEvents = [...vitsionEvents].sort((a, b) =>
    (b.date || "").localeCompare(a.date || "")
  );

  const events2026 = sortedEvents.filter((e) => (e.date || "").startsWith("2026"));
  const events2025 = sortedEvents.filter((e) => !(e.date || "").startsWith("2026"));

  return (
    <div className="relative w-full min-h-screen bg-cinema-canvas text-cinema-ink overflow-x-hidden">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none z-50 opacity-45" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-24 space-y-16">
        <EditorialPageHeader
          eyebrow="SEASON 2025–26 ARCHIVE"
          title="EVENTS PROGRAMME"
          subtitle="Workshops, film screenings, pitching competitions, and campus cinema experiences recorded across the 2025–26 season."
          showBack
          backTo="/events"
          metaRight={`${sortedEvents.length} SESSIONS`}
        />

        {/* Editorial View Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--border-hairline)]">
          <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-muted">
            SELECT VIEW FORMAT
          </span>
          <div className="inline-flex border border-[var(--border-hairline-strong)] bg-cinema-surface/70">
            <button
              type="button"
              onClick={() => setViewMode("programme")}
              className={`inline-flex items-center gap-2 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors duration-250 ${
                viewMode === "programme"
                  ? "bg-cinema-purple text-cinema-ink"
                  : "text-cinema-muted hover:text-cinema-ink"
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>PROGRAMME TIMELINE</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("posters")}
              className={`inline-flex items-center gap-2 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors duration-250 ${
                viewMode === "posters"
                  ? "bg-cinema-purple text-cinema-ink"
                  : "text-cinema-muted hover:text-cinema-ink"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>POSTER PLATES</span>
            </button>
          </div>
        </div>

        {viewMode === "programme" ? (
          <div className="space-y-20">
            {events2026.length > 0 && (
              <section className="space-y-8">
                <SectionHeader index="01 /" label="RECENT & 2026 SESSIONS" />
                <EventProgrammeList
                  events={events2026}
                  onSelectEvent={(ev) => setSelectedEvent(ev)}
                />
              </section>
            )}

            <section className="space-y-8">
              <SectionHeader index="02 /" label="2025 ARCHIVE SESSIONS" />
              <EventProgrammeList
                events={events2025}
                onSelectEvent={(ev) => setSelectedEvent(ev)}
              />
            </section>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {sortedEvents.map((item, idx) => {
              const parsed = parseEventDate(item.date);
              const wide = idx % 5 === 0;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: DURATION_REVEAL,
                    delay: Math.min((idx % 3) * 0.08, 0.24),
                    ease: CINEMA_EASE,
                  }}
                  onClick={() => setSelectedEvent(item)}
                  className={`group cursor-pointer space-y-4 ${
                    wide ? "md:col-span-6" : "md:col-span-3"
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-cinema-surface border border-[var(--border-hairline)] group-hover:border-cinema-violet/70 transition-colors duration-300 ${
                      wide ? "aspect-[16/11]" : "aspect-[4/5]"
                    }`}
                  >
                    <img
                      src={item.poster}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-cinema-purple/0 group-hover:bg-cinema-purple/15 transition-colors duration-300" />
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-semibold tracking-[0.24em] uppercase text-cinema-gold">
                        {parsed.day} {parsed.month} {parsed.year}
                        {item.participants ? ` / ${item.participants} ATTENDED` : ""}
                      </span>
                      <h3 className="font-editorial-serif text-xl font-semibold text-cinema-ink group-hover:text-cinema-gold transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-cinema-muted group-hover:text-cinema-gold shrink-0 mt-1" />
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      <EventDossierDrawer event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </div>
  );
}
