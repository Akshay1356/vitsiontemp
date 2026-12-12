import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CINEMA_EASE, DURATION_FAST, DURATION_REVEAL, VIEWPORT_ONCE } from "@/lib/motion";
import type { TeamMember } from "@/lib/vitsionData";

interface CrewPortraitSpreadProps {
  members: TeamMember[];
  emphasizeFirst?: boolean;
  showFavoriteFilm?: boolean;
}

/**
 * Film Credit Sequence Layout:
 * Desktop: Vertical list of roles & large names alongside a single live-switching portrait
 * triggered on hover/focus.
 * Mobile: Clean stacked portrait + credit blocks.
 */
const CrewPortraitSpread = ({
  members,
  showFavoriteFilm = true,
}: CrewPortraitSpreadProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMember = members[activeIndex] || members[0];

  return (
    <div>
      {/* Desktop: Interactive Credit Sequence + Single Active Portrait */}
      <div className="hidden md:grid grid-cols-12 gap-12 items-start">
        <div className="col-span-7 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {members.map((member, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.button
                key={member.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: DURATION_REVEAL,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: CINEMA_EASE,
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                className={`w-full text-left py-6 px-4 flex flex-col gap-1.5 transition-colors duration-250 focus-visible:outline-none ${
                  isActive ? "bg-cinema-purple/18" : "hover:bg-cinema-purple/10"
                }`}
              >
                <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
                  {member.role}
                </span>
                <span
                  className={`font-editorial-display italic font-black uppercase text-4xl lg:text-5xl leading-[0.88] transition-all duration-300 ease-cinema ${
                    isActive
                      ? "text-cinema-ink translate-x-2"
                      : "text-cinema-muted/75"
                  }`}
                >
                  {member.name}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Sticky Changing Portrait Frame */}
        <div className="col-span-5 sticky top-28 space-y-4">
          <div className="relative aspect-[3/4] w-full max-w-md ml-auto overflow-hidden bg-cinema-surface border border-[var(--border-hairline)]">
            <AnimatePresence mode="wait">
              {activeMember && (
                <motion.img
                  key={activeMember.id}
                  src={activeMember.image}
                  alt={activeMember.name}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: DURATION_FAST, ease: CINEMA_EASE }}
                  className="w-full h-full object-cover object-top"
                />
              )}
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-cinema-canvas/85 via-transparent to-transparent pointer-events-none" />
            {activeMember && (
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <span className="block text-[9px] font-semibold tracking-[0.26em] uppercase text-cinema-gold">
                    {activeMember.role}
                  </span>
                  <span className="font-editorial-serif text-xl text-cinema-ink">
                    {activeMember.name}
                  </span>
                </div>
                <span className="text-[10px] font-semibold tracking-[0.24em] text-cinema-muted tabular-nums">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(members.length).padStart(2, "0")}
                </span>
              </div>
            )}
          </div>

          {showFavoriteFilm && activeMember?.favoriteFilm && (
            <div className="max-w-md ml-auto flex items-center justify-between text-xs text-cinema-muted">
              <span className="uppercase tracking-[0.22em] text-[10px]">FAVORITE FILM</span>
              <span className="font-editorial-serif italic text-sm text-cinema-gold">
                {activeMember.favoriteFilm}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Fallback: Large Portrait + Name Credit Blocks */}
      <div className="md:hidden space-y-12">
        {members.map((member, idx) => (
          <motion.article
            key={member.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: DURATION_REVEAL,
              delay: Math.min(idx * 0.06, 0.18),
              ease: CINEMA_EASE,
            }}
            className="space-y-4"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-cinema-surface border border-[var(--border-hairline)]">
              <img
                src={member.image}
                alt={member.name}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="space-y-1">
              <span className="block text-[10px] font-semibold tracking-[0.26em] uppercase text-cinema-gold">
                {member.role}
              </span>
              <h3 className="font-editorial-display italic font-black uppercase text-4xl leading-[0.88] text-cinema-ink">
                {member.name}
              </h3>
              {showFavoriteFilm && member.favoriteFilm && (
                <p className="text-xs text-cinema-muted pt-1">
                  Favorite Film:{" "}
                  <span className="font-editorial-serif italic text-cinema-ink/90">
                    {member.favoriteFilm}
                  </span>
                </p>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export default CrewPortraitSpread;
