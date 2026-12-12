import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CINEMA_EASE, DURATION_SECTION, VIEWPORT_ONCE } from "@/lib/motion";
import type { VitsionFilm } from "@/lib/vitsionData";

interface FilmCatalogueMosaicProps {
  films: VitsionFilm[];
}

/**
 * Sequential film scenes (no grid/cards):
 * - Scene 01 (and odd): ~70% width still left, huge title overlapping right image boundary, vertical metadata beside it
 * - Scene 02 (and 3rd % 3 === 1): reversed orientation (still right, title overlapping left boundary)
 * - Scene 03 (every 3rd film): full-width widescreen cinema plate with partially cropped oversized title
 */
const FilmCatalogueMosaic = ({ films }: FilmCatalogueMosaicProps) => {
  return (
    <div className="space-y-24 md:space-y-36">
      {films.map((film, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        const mode = idx % 3; // 0 = left-heavy overlap, 1 = right-heavy reversed, 2 = full-bleed plate
        const visualSrc = film.banner || film.poster;

        if (mode === 2) {
          return (
            <motion.article
              key={film.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: DURATION_SECTION, ease: CINEMA_EASE }}
              className="relative"
            >
              <Link
                to={`/films/${film.slug}`}
                className="group relative block w-full h-[54vh] min-h-[380px] sm:min-h-[480px] overflow-hidden bg-cinema-surface border-y border-[var(--border-hairline)]"
              >
                <img
                  src={visualSrc}
                  alt={film.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-450 ease-cinema group-hover:scale-[1.025]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-cinema-canvas via-cinema-canvas/35 to-cinema-canvas/55" />
                <div className="absolute inset-0 bg-cinema-purple/10 group-hover:bg-cinema-purple/30 transition-colors duration-350 ease-cinema" />

                {/* Top Corner Metadata */}
                <div className="absolute top-5 left-5 right-5 sm:top-8 sm:left-10 sm:right-10 flex items-center justify-between text-[10px] font-semibold tracking-[0.28em] uppercase">
                  <span className="text-cinema-gold group-hover:text-cinema-gold-warm transition-colors duration-300">
                    {num} / {film.genre ? film.genre.split("|")[0].trim() : "SHORT FILM"}
                  </span>
                  <span className="text-cinema-ink/80 inline-flex items-center gap-1.5">
                    <span>DIR. {film.director}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-cinema-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-250" />
                  </span>
                </div>

                {/* Partially Cropped Oversized Centered Title */}
                <div className="absolute inset-x-0 -bottom-3 sm:-bottom-5 px-4 sm:px-10 flex justify-center overflow-hidden pointer-events-none">
                  <h3 className="font-editorial-display italic font-black uppercase text-[clamp(3.2rem,10.5vw,9.5rem)] leading-[0.8] tracking-[-0.03em] text-cinema-ink text-center whitespace-nowrap transition-transform duration-350 ease-cinema group-hover:-translate-y-2">
                    {film.title}
                  </h3>
                </div>
              </Link>
            </motion.article>
          );
        }

        const reversed = mode === 1;

        return (
          <motion.article
            key={film.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: DURATION_SECTION, ease: CINEMA_EASE }}
          >
            <Link
              to={`/films/${film.slug}`}
              className="group relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0"
            >
              {/* Film Frame (68-75% desktop width) */}
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden bg-cinema-surface border border-[var(--border-hairline)] group-hover:border-cinema-violet/65 transition-colors duration-350 ${
                  reversed ? "lg:col-span-8 lg:col-start-5" : "lg:col-span-8 lg:col-start-1"
                }`}
              >
                <img
                  src={visualSrc}
                  alt={film.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-450 ease-cinema group-hover:scale-[1.025]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cinema-canvas/85 via-transparent to-black/25" />
                <div className="absolute inset-0 bg-cinema-purple/0 group-hover:bg-cinema-purple/25 transition-colors duration-350 ease-cinema" />

                <span className="absolute top-4 left-4 text-[11px] font-semibold tracking-[0.28em] text-cinema-gold group-hover:text-cinema-gold-warm transition-colors duration-300">
                  {num}
                </span>
              </div>

              {/* Overlapping Title + Vertically Aligned Metadata */}
              <div
                className={`relative z-20 flex flex-col justify-center space-y-5 lg:py-8 ${
                  reversed
                    ? "lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:pr-8"
                    : "lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:pl-8 lg:text-right lg:items-end"
                }`}
              >
                <div
                  className={`flex items-center gap-3 text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold group-hover:text-cinema-gold-warm transition-colors duration-300 ${
                    reversed ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  <span>{film.year || "SHORT FILM"}</span>
                  <span className="w-5 h-[1px] bg-cinema-gold/60" />
                  <span>{film.duration || "VITSION"}</span>
                </div>

                {/* Title Overlapping Image Edge */}
                <h3
                  className={`font-editorial-display italic font-black uppercase text-[clamp(3.1rem,7.2vw,6.8rem)] leading-[0.84] tracking-[-0.025em] text-cinema-ink transition-transform duration-350 ease-cinema ${
                    reversed ? "lg:-mr-24 group-hover:translate-x-1.5" : "lg:-ml-24 group-hover:-translate-x-1.5"
                  }`}
                >
                  {film.title}
                </h3>

                <p className="text-xs sm:text-sm text-cinema-muted font-light leading-relaxed max-w-sm">
                  {film.desc}
                </p>

                <div className="flex items-center gap-4 pt-1">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-cinema-ink/85">
                    DIR. {film.director}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-cinema-gold group-hover:text-cinema-gold-warm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-250" />
                </div>
              </div>

              {/* Subtle Vertical Metadata Stamp Outside Frame Edge (Desktop) */}
              <div
                aria-hidden="true"
                className={`hidden xl:flex absolute top-1/2 -translate-y-1/2 items-center pointer-events-none select-none ${
                  reversed ? "left-0 -ml-10" : "right-0 -mr-10"
                }`}
              >
                <span className="-rotate-90 text-[9px] font-semibold tracking-[0.34em] uppercase text-cinema-gold/75 group-hover:text-cinema-gold-warm whitespace-nowrap transition-colors duration-300">
                  {num} &bull; {film.director}
                </span>
              </div>
            </Link>
          </motion.article>
        );
      })}
    </div>
  );
};

export default FilmCatalogueMosaic;
