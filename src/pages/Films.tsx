import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Film } from "lucide-react";
import UpcomingMovie from "@/components/UpcomingMovie";
import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import SectionHeader from "@/components/editorial/SectionHeader";
import FilmDetailModal, { type EditorialFilm } from "@/components/editorial/FilmDetailModal";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import {
  CINEMA_EASE,
  DURATION_REVEAL,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import rawFilmsData from "@/data/films.json";

const filmsData = rawFilmsData as { row1: EditorialFilm[]; row2: EditorialFilm[] };
const allFilms: EditorialFilm[] = [...filmsData.row1, ...filmsData.row2];

export default function Films() {
  const [selectedFilm, setSelectedFilm] = useState<EditorialFilm | null>(null);

  return (
    <div className="relative min-h-screen w-full bg-[#0A0A0A] text-[#F2EEE8] overflow-x-hidden">
      <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-60" />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-24">
        <EditorialPageHeader
          eyebrow="FILM ARCHIVE"
          title="OUR WORK"
          subtitle="Short films, silent cinema, and student productions crafted by VITSION Movie Makers Club at VIT Chennai."
        />

        {/* Upcoming Premiere Block */}
        <section className="mb-20">
          <SectionHeader label="UPCOMING PROJECTS" className="mb-8" />

          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#141414] border border-[var(--border-hairline)] p-6 sm:p-10">
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <UpcomingMovie />
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.26em] uppercase text-[#B92A2A]">
                <Film className="w-3.5 h-3.5" />
                <span>IN PRODUCTION</span>
              </div>

              <h2 className="font-editorial-serif text-3xl sm:text-4xl font-semibold text-[#F2EEE8] leading-tight">
                Next Campus Premiere — <span className="italic text-[#B92A2A]">Coming Soon</span>
              </h2>

              <p className="text-sm sm:text-base text-[#B5AFA6] font-light leading-relaxed max-w-xl">
                Our crew is currently in production on our next original student short film. Follow our channels or
                explore our released catalogue below while we prepare for premiere screening.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a href="#now-showing" className="editorial-btn-outline">
                  <span>BROWSE CATALOGUE</span>
                </a>
              </div>
            </div>
          </RevealSection>
        </section>

        {/* Now Showing / Film Catalogue */}
        <section id="now-showing">
          <SectionHeader label="NOW SHOWING — FILM CATALOGUE" className="mb-10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allFilms.map((film, idx) => (
              <motion.article
                key={film.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: DURATION_REVEAL,
                  delay: Math.min(idx * 0.08, 0.24),
                  ease: CINEMA_EASE,
                }}
                onClick={() => setSelectedFilm(film)}
                className="group cursor-pointer bg-[#141414] border border-[var(--border-hairline)] hover:border-[#B92A2A]/75 transition-colors duration-300 ease-cinema flex flex-col"
              >
                {/* Poster Thumbnail */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0A0A0A] border-b border-[var(--border-hairline)]">
                  <img
                    src={film.poster}
                    alt={film.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-75 group-hover:opacity-95 transition-opacity duration-300" />

                  <span className="absolute bottom-3 right-3 w-9 h-9 border border-white/40 bg-[#0A0A0A]/80 group-hover:border-[#B92A2A] group-hover:bg-[#B92A2A] flex items-center justify-center transition-colors duration-250">
                    <Play className="w-3.5 h-3.5 fill-[#F2EEE8] text-[#F2EEE8] ml-0.5" />
                  </span>
                </div>

                {/* Metadata */}
                <div className="p-5 flex flex-col flex-grow gap-2.5">
                  <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#B92A2A]">
                    SHORT FILM
                  </span>
                  <h3 className="font-editorial-serif text-xl font-semibold text-[#F2EEE8] leading-snug transition-transform duration-300 ease-cinema group-hover:-translate-y-[3px]">
                    {film.title}
                  </h3>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#B5AFA6]">
                    Dir. {film.director.trim()}
                  </p>
                  <p className="text-xs text-[#B5AFA6]/85 font-light leading-relaxed line-clamp-3 mt-1">
                    {film.desc}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </div>

      <FilmDetailModal film={selectedFilm} onClose={() => setSelectedFilm(null)} />
    </div>
  );
}
