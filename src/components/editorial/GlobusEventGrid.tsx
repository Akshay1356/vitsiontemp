import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Calendar, Clock, MapPin, ArrowUpRight, Info } from "lucide-react";
import GlobusFooter from "@/components/GlobusFooter";
import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import { CINEMA_EASE, DURATION_REVEAL, VIEWPORT_ONCE } from "@/lib/motion";
import EventModal from "@/pages/GlobusEvents/EventModal";

export interface GlobusEventItem {
  id: number;
  title: string;
  desc: string;
  date: string;
  time: string;
  venue: string;
  poster: string;
  infoImages: string[];
}

interface GlobusEventGridProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: GlobusEventItem[];
  columns?: 2 | 3;
}

const trackTabs = [
  { code: "01", label: "Create", path: "/online-events" },
  { code: "02", label: "Compete", path: "/main-events" },
  { code: "03", label: "Conquer", path: "/workshop" },
];

/**
 * Editorial alternating programme spread for Globus festival tracks.
 */
const GlobusEventGrid = ({
  eyebrow,
  title,
  subtitle,
  items,
}: GlobusEventGridProps) => {
  const [selectedItem, setSelectedItem] = useState<GlobusEventItem | null>(null);
  const location = useLocation();

  return (
    <section className="min-h-screen w-full bg-cinema-canvas text-cinema-ink relative overflow-x-hidden flex flex-col">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none z-50 opacity-45" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-20 flex-grow space-y-12">
        <EditorialPageHeader
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          showBack
          backTo="/globus"
          metaRight={`${items.length} EVENTS`}
        />

        {/* Track Navigation Strip */}
        <div className="flex flex-wrap items-center gap-6 pb-8 border-b border-[var(--border-hairline)]">
          {trackTabs.map((tab) => {
            const active = location.pathname === tab.path;
            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={`inline-flex items-baseline gap-2 pb-1 border-b transition-colors duration-250 ${
                  active
                    ? "border-cinema-gold text-cinema-ink"
                    : "border-transparent text-cinema-muted hover:text-cinema-ink"
                }`}
              >
                <span className="text-[10px] font-semibold tracking-[0.24em] text-cinema-gold">
                  {tab.code}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.22em]">
                  {tab.label}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Alternating Asymmetric Event Spreads */}
        <div className="divide-y divide-[var(--border-hairline)]">
          {items.map((item, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: DURATION_REVEAL,
                  delay: Math.min((idx % 2) * 0.08, 0.16),
                  ease: CINEMA_EASE,
                }}
                className="group py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Poster Visual */}
                <div
                  className={`lg:col-span-6 ${reversed ? "lg:order-2" : "lg:order-1"}`}
                >
                  <div className="relative aspect-[4/3] w-full bg-cinema-surface border border-[var(--border-hairline)] group-hover:border-cinema-violet/70 transition-colors duration-300 overflow-hidden p-3 flex items-center justify-center">
                    <img
                      src={item.poster}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Editorial Details */}
                <div
                  className={`lg:col-span-6 space-y-6 ${reversed ? "lg:order-1" : "lg:order-2"}`}
                >
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-cinema-muted">
                    <span className="text-cinema-gold">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-cinema-ink">
                      <Calendar className="w-3.5 h-3.5 text-cinema-gold" />
                      {item.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-cinema-violet" />
                      {item.time}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-cinema-violet" />
                      {item.venue}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h2 className="font-editorial-display italic font-black uppercase text-4xl sm:text-5xl leading-[0.88] text-cinema-ink">
                      {item.title}
                    </h2>
                    <p className="text-sm sm:text-base text-cinema-muted font-light leading-relaxed max-w-xl">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="editorial-btn-outline"
                    >
                      <Info className="w-3.5 h-3.5" />
                      <span>MORE INFO</span>
                    </button>

                    <a
                      href="https://eventhubcc.vit.ac.in/EventHub/login"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-btn-primary group/btn"
                    >
                      <span>REGISTER NOW</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-250" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <GlobusFooter />

      <EventModal
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.title || ""}
        images={selectedItem ? [selectedItem.poster, ...selectedItem.infoImages] : []}
      />
    </section>
  );
};

export default GlobusEventGrid;
