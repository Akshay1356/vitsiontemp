import { useState } from "react";
import { motion } from "framer-motion";
import { CINEMA_EASE, DURATION_REVEAL, VIEWPORT_ONCE } from "@/lib/motion";
import type { TeamMember } from "@/lib/vitsionData";

interface CrewPortraitSpreadProps {
  members: TeamMember[];
  emphasizeFirst?: boolean;
  showFavoriteFilm?: boolean;
}

/**
 * Unboxed editorial portrait row avoiding uniform corporate card boxes.
 * Optional lead emphasis enlarges the first member column to break visual symmetry.
 */
const CrewPortraitSpread = ({
  members,
  emphasizeFirst = true,
  showFavoriteFilm = true,
}: CrewPortraitSpreadProps) => {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-x-7 gap-y-12 items-end">
      {members.map((member, idx) => {
        const isLead = emphasizeFirst && idx === 0;
        const colClass = emphasizeFirst
          ? isLead
            ? "sm:col-span-2 lg:col-span-4"
            : members.length === 4
              ? idx === 1
                ? "lg:col-span-3"
                : idx === 2
                  ? "lg:col-span-3"
                  : "lg:col-span-2"
              : "lg:col-span-2"
          : "lg:col-span-3";

        const isActive = activeId === member.id;

        return (
          <motion.article
            key={member.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: DURATION_REVEAL,
              delay: Math.min(idx * 0.08, 0.24),
              ease: CINEMA_EASE,
            }}
            onClick={() => setActiveId(isActive ? null : member.id)}
            className={`group cursor-pointer flex flex-col ${colClass}`}
          >
            {/* Large Unboxed Portrait Crop */}
            <div
              className={`relative w-full overflow-hidden bg-cinema-surface border-b border-cinema-violet/35 group-hover:border-cinema-violet transition-colors duration-300 ${
                isLead ? "aspect-[3/4]" : "aspect-[3/4] lg:aspect-[4/5]"
              }`}
            >
              {member.image ? (
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top grayscale-[18%] group-hover:grayscale-0 transition-transform duration-450 ease-cinema group-hover:scale-[1.025]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="font-editorial-serif text-5xl text-cinema-ink">
                    {member.initial}
                  </span>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-cinema-canvas/70 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-cinema-purple/0 group-hover:bg-cinema-purple/12 transition-colors duration-300 pointer-events-none" />
            </div>

            {/* Clean Typography Below Image */}
            <div className="pt-4 space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <h3
                  className={`font-editorial-serif font-semibold text-cinema-ink leading-snug transition-transform duration-300 ease-cinema group-hover:-translate-y-0.5 ${
                    isLead ? "text-2xl" : "text-xl"
                  }`}
                >
                  {member.name}
                </h3>
                <span className="text-[10px] font-semibold tracking-[0.2em] text-cinema-muted/70">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-cinema-gold">
                {member.role}
              </p>

              {showFavoriteFilm && member.favoriteFilm && (
                <p className="text-xs text-cinema-muted/85 pt-1 font-light">
                  Fav. Film:{" "}
                  <span className="font-editorial-serif italic text-cinema-ink/85">
                    {member.favoriteFilm}
                  </span>
                </p>
              )}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
};

export default CrewPortraitSpread;
