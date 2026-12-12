import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import { getExternalFilmUrl, getFilmBySlug, vitsionFilms } from "@/lib/vitsionData";

export default function FilmDetail() {
  const { slug } = useParams<{ slug: string }>();
  const film = getFilmBySlug(slug);

  if (!film) {
    return (
      <div className="min-h-screen bg-cinema-canvas text-cinema-ink flex flex-col items-center justify-center px-6 text-center space-y-6">
        <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-cinema-gold">
          FILM NOT FOUND
        </span>
        <h1 className="font-editorial-display italic font-black uppercase text-5xl sm:text-7xl">
          ARCHIVE ENTRY MISSING
        </h1>
        <Link to="/films" className="editorial-btn-primary">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>BACK TO FILM ARCHIVE</span>
        </Link>
      </div>
    );
  }

  const related = vitsionFilms.filter((item) => item.slug !== film.slug);

  // Build metadata items solely from real JSON fields available for this film
  const metaSpecs = [
    { label: "DIRECTOR", value: film.director },
    ...(film.year ? [{ label: "YEAR", value: film.year }] : []),
    ...(film.duration ? [{ label: "RUNTIME", value: film.duration }] : []),
    ...(film.language ? [{ label: "LANGUAGE", value: film.language }] : []),
    ...(film.certificate ? [{ label: "CERT", value: film.certificate }] : []),
  ];

  return (
    <div className="relative min-h-screen w-full bg-cinema-canvas text-cinema-ink overflow-x-hidden">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none z-50 opacity-45" />

      {/* Atmospheric Film Backdrop */}
      <div className="relative w-full min-h-[55vh] flex items-end pt-28 pb-12 overflow-hidden border-b border-[var(--border-hairline)]">
        <img
          src={film.banner || film.poster}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cinema-canvas via-cinema-canvas/75 to-black/70" />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(circle at 75% 35%, rgba(91, 33, 182, 0.2) 0%, transparent 60%)",
          }}
        />

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 space-y-6">
          <Link
            to="/films"
            className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.26em] uppercase text-cinema-muted hover:text-cinema-gold transition-colors duration-250 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform duration-250" />
            <span>BACK TO OUR WORK</span>
          </Link>

          <div className="space-y-3">
            <span className="inline-block text-[11px] font-semibold tracking-[0.3em] uppercase text-cinema-gold">
              {film.genre || "VITSION ORIGINAL SHORT FILM"}
            </span>
            <h1 className="font-editorial-display italic font-black uppercase text-[clamp(3.4rem,9vw,7.4rem)] leading-[0.84] tracking-[-0.02em] text-cinema-ink">
              {film.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Film Dossier Body */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 py-16 md:py-24 space-y-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Poster Plate */}
          <RevealSection className="lg:col-span-5">
            <div className="bg-cinema-surface border border-[var(--border-hairline)] overflow-hidden p-2">
              <img
                src={film.poster}
                alt={film.title}
                className="w-full h-auto object-cover"
              />
            </div>
          </RevealSection>

          {/* Specs, Synopsis & Screening Link */}
          <RevealSection delay={0.08} className="lg:col-span-7 space-y-10">
            {/* Metadata Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pb-8 border-b border-[var(--border-hairline)]">
              {metaSpecs.map((spec) => (
                <div key={spec.label} className="space-y-1">
                  <span className="block text-[9px] font-semibold tracking-[0.26em] uppercase text-cinema-gold">
                    {spec.label}
                  </span>
                  <span className="font-editorial-serif text-lg text-cinema-ink">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Synopsis */}
            <div className="space-y-4">
              <h2 className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-violet">
                SYNOPSIS
              </h2>
              <p className="text-base sm:text-lg text-cinema-ink/90 font-light leading-relaxed">
                {film.desc}
              </p>
            </div>

            {film.tags && film.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {film.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 border border-[var(--border-hairline)] text-[10px] font-semibold uppercase tracking-[0.2em] text-cinema-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={getExternalFilmUrl(film.link)}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-btn-primary group"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>WATCH FILM</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-250" />
              </a>
              <Link to="/films" className="editorial-btn-outline">
                <span>ALL RELEASES</span>
              </Link>
            </div>
          </RevealSection>
        </div>

        {/* Related Club Work */}
        <section className="pt-14 border-t border-[var(--border-hairline)] space-y-8">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[11px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
              MORE FROM THE ARCHIVE
            </span>
            <Link
              to="/films"
              className="text-[10px] font-semibold tracking-[0.24em] uppercase text-cinema-muted hover:text-cinema-ink transition-colors"
            >
              FULL PROGRAMME &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/films/${item.slug}`}
                className="group block border border-[var(--border-hairline)] bg-cinema-surface/60 hover:border-cinema-violet/70 transition-colors duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden bg-cinema-canvas">
                  <img
                    src={item.poster}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 space-y-1">
                  <h3 className="font-editorial-serif italic text-xl text-cinema-ink group-hover:text-cinema-gold transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-cinema-muted">
                    Dir. {item.director}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
