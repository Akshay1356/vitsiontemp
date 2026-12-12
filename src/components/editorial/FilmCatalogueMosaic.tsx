import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Play, ArrowUpRight } from "lucide-react";
import { CINEMA_EASE, DURATION_REVEAL, VIEWPORT_ONCE } from "@/lib/motion";
import type { VitsionFilm } from "@/lib/vitsionData";

interface FilmCatalogueMosaicProps {
  films: VitsionFilm[];
}

interface FilmTileProps {
  film: VitsionFilm;
  className?: string;
  imageClass?: string;
  large?: boolean;
  delay?: number;
}

function FilmTile({ film, className = "", imageClass = "", large = false, delay = 0 }: FilmTileProps) {
  const visualSrc = large && film.banner ? film.banner : film.poster;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: DURATION_REVEAL, delay, ease: CINEMA_EASE }}
      className={className}
    >
      <Link
        to={`/films/${film.slug}`}
        className="group relative block w-full h-full overflow-hidden bg-cinema-surface border border-[var(--border-hairline)] hover:border-cinema-violet/70 transition-colors duration-300 ease-cinema"
      >
        <img
          src={visualSrc}
          alt={film.title}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover object-center transition-transform duration-450 ease-cinema group-hover:scale-[1.03] ${imageClass}`}
        />

        {/* Subtle purple tint + cinema legibility scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-cinema-canvas via-cinema-canvas/35 to-transparent opacity-90 transition-opacity duration-300" />
        <div className="absolute inset-0 bg-cinema-purple/0 group-hover:bg-cinema-purple/25 transition-colors duration-300 ease-cinema" />

        {/* Editorial Overlay Info */}
        <div className="absolute inset-0 p-5 sm:p-7 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-cinema-gold">
              {film.genre ? film.genre.split("|")[0].trim() : "SHORT FILM"}
              {film.year ? ` / ${film.year}` : ""}
            </span>
            <ArrowUpRight className="w-4 h-4 text-cinema-ink/60 group-hover:text-cinema-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-250" />
          </div>

          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1.5 min-w-0 transition-transform duration-300 ease-cinema group-hover:-translate-y-0.5">
              <h3
                className={`font-editorial-serif italic font-semibold text-cinema-ink leading-[1.05] truncate ${
                  large ? "text-3xl sm:text-4xl lg:text-5xl" : "text-2xl sm:text-3xl"
                }`}
              >
                {film.title}
              </h3>
              <p className="text-[11px] uppercase tracking-[0.2em] text-cinema-muted truncate">
                Dir. {film.director}
              </p>
            </div>

            <span
              aria-hidden="true"
              className="w-10 h-10 rounded-full border border-cinema-gold/70 bg-cinema-canvas/60 text-cinema-gold group-hover:bg-cinema-gold group-hover:text-cinema-canvas flex items-center justify-center shrink-0 transition-colors duration-250"
            >
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

/**
 * Asymmetric festival programme mosaic:
 * Row 1: ~60% lead widescreen film beside two vertically stacked entries.
 * Row 2: Reversed asymmetric composition for remaining entries.
 */
const FilmCatalogueMosaic = ({ films }: FilmCatalogueMosaicProps) => {
  const [first, second, third, fourth, ...rest] = films;

  return (
    <div className="space-y-6">
      {/* Row 1: ~60% feature left + 2 stacked right */}
      {first && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <FilmTile
            film={first}
            large
            className="lg:col-span-7 min-h-[340px] sm:min-h-[420px] lg:min-h-[520px]"
          />

          {(second || third) && (
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {second && <FilmTile film={second} delay={0.08} className="min-h-[245px]" />}
              {third && <FilmTile film={third} delay={0.14} className="min-h-[245px]" />}
            </div>
          )}
        </div>
      )}

      {/* Row 2: Reversed focal highlight */}
      {fourth && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 bg-cinema-surface/60 border border-[var(--border-hairline)] p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
                PROGRAMME SPOTLIGHT
              </span>
              <h3 className="font-editorial-serif italic text-2xl sm:text-3xl text-cinema-ink leading-snug">
                {fourth.title}
              </h3>
              <p className="text-sm text-cinema-muted font-light leading-relaxed">
                {fourth.desc}
              </p>
            </div>
            <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between text-[11px] uppercase tracking-[0.22em]">
              <span className="text-cinema-muted">Dir. {fourth.director}</span>
              <Link
                to={`/films/${fourth.slug}`}
                className="text-cinema-gold hover:text-cinema-ink transition-colors duration-250 inline-flex items-center gap-1.5"
              >
                <span>READ DOSSIER</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <FilmTile
            film={fourth}
            large
            delay={0.08}
            className="lg:col-span-7 min-h-[300px] sm:min-h-[360px]"
          />
        </div>
      )}

      {/* Any extra future films in films.json */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rest.map((film, i) => (
            <FilmTile key={film.slug} film={film} delay={i * 0.06} className="min-h-[300px]" />
          ))}
        </div>
      )}
    </div>
  );
};

export default FilmCatalogueMosaic;
