import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, ArrowUpRight, Info } from "lucide-react";
import GlobusFooter from "@/components/GlobusFooter";
import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import {
  CINEMA_EASE,
  DURATION_REVEAL,
  VIEWPORT_ONCE,
} from "@/lib/motion";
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

const GlobusEventGrid = ({
  eyebrow,
  title,
  subtitle,
  items,
  columns = 2,
}: GlobusEventGridProps) => {
  const [selectedItem, setSelectedItem] = useState<GlobusEventItem | null>(null);

  return (
    <section className="min-h-screen w-full bg-[#0A0A0A] text-[#F2EEE8] relative overflow-x-hidden flex flex-col">
      <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-60" />

      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-20 flex-grow">
        <EditorialPageHeader
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          showBack
          backTo="/globus"
        />

        <div
          className={
            columns === 3
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "grid grid-cols-1 md:grid-cols-2 gap-8"
          }
        >
          {items.map((item, idx) => (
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
              className="group bg-[#141414] border border-[var(--border-hairline)] hover:border-[#B92A2A]/70 transition-colors duration-300 ease-cinema flex flex-col"
            >
              {/* Poster Frame */}
              <div className="relative aspect-[4/3] w-full bg-[#0A0A0A] border-b border-[var(--border-hairline)] overflow-hidden p-3 flex items-center justify-center">
                <img
                  src={item.poster}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain transition-transform duration-450 ease-cinema group-hover:scale-[1.02]"
                />
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-grow gap-4">
                {/* Metadata Strip */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B5AFA6]">
                  <span className="inline-flex items-center gap-1.5 text-[#F2EEE8]">
                    <Calendar className="w-3 h-3 text-[#B92A2A]" />
                    {item.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-[#B92A2A]" />
                    {item.time}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-[#B92A2A]" />
                    {item.venue}
                  </span>
                </div>

                <div>
                  <h2 className="font-editorial-serif text-2xl font-semibold text-[#F2EEE8] leading-snug transition-transform duration-300 ease-cinema group-hover:-translate-y-[3px]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#B5AFA6] font-light leading-relaxed mt-2">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 mt-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="editorial-btn-outline w-full"
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>More Info</span>
                  </button>

                  <a
                    href="https://eventhubcc.vit.ac.in/EventHub/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-btn-primary w-full group/btn"
                  >
                    <span>Register Now</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-250 ease-cinema" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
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
