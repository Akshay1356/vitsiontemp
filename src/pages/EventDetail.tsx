import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, Users } from "lucide-react";
import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import { getEventById, parseEventDate, vitsionEvents } from "@/lib/vitsionData";

export default function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const event = getEventById(id);

  if (!event) {
    return (
      <div className="min-h-screen bg-cinema-canvas text-cinema-ink flex flex-col items-center justify-center px-6 text-center space-y-6">
        <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-cinema-gold">
          SESSION NOT FOUND
        </span>
        <h1 className="font-editorial-display italic font-black uppercase text-5xl sm:text-7xl">
          EVENT NOT FOUND
        </h1>
        <Link to="/events/2025-26" className="editorial-btn-primary">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>BACK TO PROGRAMME</span>
        </Link>
      </div>
    );
  }

  const parsed = parseEventDate(event.date);
  const gallery = event.galleryImages || [];
  const currentIdx = vitsionEvents.findIndex((e) => e.id === event.id);
  const nextEvent =
    currentIdx >= 0 ? vitsionEvents[(currentIdx + 1) % vitsionEvents.length] : undefined;

  return (
    <div className="relative min-h-screen w-full bg-cinema-canvas text-cinema-ink overflow-x-hidden">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none z-50 opacity-45" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-24 space-y-20">
        <EditorialPageHeader
          eyebrow={`SESSION ARCHIVE / #${event.id.padStart(2, "0")}`}
          title={event.title}
          subtitle={event.description}
          showBack
          backTo="/events/2025-26"
          metaRight={parsed.formatted || undefined}
        />

        {/* Lead Poster & Editorial Synopsis */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <RevealSection className="lg:col-span-5">
            <div className="bg-cinema-surface border border-[var(--border-hairline)] overflow-hidden p-2">
              <img src={event.poster} alt={event.title} className="w-full h-auto object-cover" />
            </div>
          </RevealSection>

          <RevealSection delay={0.08} className="lg:col-span-7 space-y-8">
            <div className="flex flex-wrap items-center gap-8 pb-6 border-b border-[var(--border-hairline)]">
              {parsed.formatted && (
                <div className="space-y-1">
                  <span className="flex items-center gap-1.5 text-[9px] font-semibold tracking-[0.26em] uppercase text-cinema-gold">
                    <Calendar className="w-3 h-3" />
                    DATE
                  </span>
                  <span className="font-editorial-serif text-xl text-cinema-ink">
                    {parsed.formatted}
                  </span>
                </div>
              )}

              {event.participants && (
                <div className="space-y-1">
                  <span className="flex items-center gap-1.5 text-[9px] font-semibold tracking-[0.26em] uppercase text-cinema-gold">
                    <Users className="w-3 h-3" />
                    PARTICIPATION
                  </span>
                  <span className="font-editorial-serif text-xl text-cinema-ink">
                    {event.participants} Students
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h2 className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-violet">
                SESSION OVERVIEW
              </h2>
              <p className="text-base sm:text-lg text-cinema-muted font-light leading-relaxed whitespace-pre-line">
                {event.longDescription || event.description}
              </p>
            </div>
          </RevealSection>
        </section>

        {/* Event Photographic Gallery */}
        {gallery.length > 0 && (
          <section className="space-y-8 pt-12 border-t border-[var(--border-hairline)]">
            <span className="block text-[11px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
              EVENT DOCUMENTATION STILLS
            </span>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {gallery.map((img, i) => (
                <RevealSection
                  key={`${img}-${i}`}
                  delay={i * 0.06}
                  className={
                    i === 0
                      ? "md:col-span-7 aspect-[16/10] overflow-hidden border border-[var(--border-hairline)] bg-cinema-surface"
                      : "md:col-span-5 aspect-[16/10] overflow-hidden border border-[var(--border-hairline)] bg-cinema-surface"
                  }
                >
                  <img
                    src={img}
                    alt={`${event.title} documentation ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </RevealSection>
              ))}
            </div>
          </section>
        )}

        {/* Next Event Strip */}
        {nextEvent && (
          <div className="pt-12 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Link
              to="/events/2025-26"
              className="text-[11px] font-semibold tracking-[0.22em] uppercase text-cinema-muted hover:text-cinema-ink transition-colors"
            >
              &larr; ALL 2025–26 SESSIONS
            </Link>
            <Link
              to={`/events/2025-26/${nextEvent.id}`}
              className="inline-flex items-center gap-3 text-right group"
            >
              <div>
                <span className="block text-[9px] font-semibold tracking-[0.26em] uppercase text-cinema-gold">
                  NEXT IN PROGRAMME
                </span>
                <span className="font-editorial-serif italic text-xl text-cinema-ink group-hover:text-cinema-gold transition-colors">
                  {nextEvent.title}
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-cinema-gold group-hover:translate-x-1 transition-transform duration-250" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
