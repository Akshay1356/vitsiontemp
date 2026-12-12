import { Link } from "react-router-dom";
import { ArrowUpRight, Film } from "lucide-react";
import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import SectionHeader from "@/components/editorial/SectionHeader";
import FilmCatalogueMosaic from "@/components/editorial/FilmCatalogueMosaic";
import UpcomingMovie from "@/components/UpcomingMovie";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import { getExternalFilmUrl, vitsionFilms } from "@/lib/vitsionData";

export default function Films() {
  return (
    <div className="relative min-h-screen w-full bg-cinema-canvas text-cinema-ink overflow-x-hidden">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none z-50 opacity-45" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-24 space-y-24">
        <EditorialPageHeader
          eyebrow="FILM ARCHIVE"
          title="OUR WORK"
          subtitle="Short films, silent cinema, and student productions crafted by VITSION Movie Makers Club at VIT Chennai."
          metaRight={`${vitsionFilms.length} RELEASED TITLES`}
        />

        {/* Upcoming Production Feature Spread */}
        <section className="space-y-10">
          <SectionHeader index="01 /" label="IN PRODUCTION" title="NEXT CAMPUS PREMIERE" />

          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <UpcomingMovie />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
                <Film className="w-3.5 h-3.5 text-cinema-violet" />
                <span>UPCOMING RELEASE</span>
              </div>

              <h2 className="font-editorial-serif text-3xl sm:text-5xl font-semibold text-cinema-ink leading-[1.1]">
                Coming <span className="italic text-cinema-violet">Soon</span> to Campus Screens
              </h2>

              <p className="text-sm sm:text-base text-cinema-muted font-light leading-relaxed max-w-xl">
                Our crew is currently in production on our next original student short film. Explore our
                released festival catalogue below while we prepare for premiere screening.
              </p>

              <div className="pt-2">
                <a href="#programme" className="editorial-btn-outline">
                  <span>BROWSE FESTIVAL PROGRAMME</span>
                </a>
              </div>
            </div>
          </RevealSection>
        </section>

        {/* Asymmetric Festival Programme Showcase */}
        <section id="programme" className="space-y-12">
          <SectionHeader
            index="02 /"
            label="CURATED PROGRAMME"
            title="ORIGINAL SHORT FILMS"
          />

          <FilmCatalogueMosaic films={vitsionFilms} />
        </section>

        {/* Compact Editorial Catalogue Index Table */}
        <section className="space-y-8">
          <SectionHeader index="03 /" label="COMPLETE INDEX" />

          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {vitsionFilms.map((film, idx) => (
              <div
                key={film.slug}
                className="group grid grid-cols-1 md:grid-cols-12 items-center gap-4 py-5 px-3 sm:px-5 hover:bg-cinema-purple/12 transition-colors duration-250"
              >
                <div className="md:col-span-1 text-[10px] font-semibold tracking-[0.24em] text-cinema-gold">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <div className="md:col-span-4">
                  <Link
                    to={`/films/${film.slug}`}
                    className="font-editorial-serif italic text-xl font-semibold text-cinema-ink group-hover:text-cinema-gold transition-colors duration-250"
                  >
                    {film.title}
                  </Link>
                </div>
                <div className="md:col-span-4 text-xs uppercase tracking-[0.2em] text-cinema-muted">
                  Dir. {film.director}
                  {film.year ? ` / ${film.year}` : ""}
                </div>
                <div className="md:col-span-3 flex items-center md:justify-end gap-5 text-[10px] font-semibold uppercase tracking-[0.22em]">
                  <a
                    href={getExternalFilmUrl(film.link)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cinema-muted hover:text-cinema-ink inline-flex items-center gap-1 transition-colors"
                  >
                    <span>WATCH</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <Link
                    to={`/films/${film.slug}`}
                    className="text-cinema-gold hover:text-cinema-ink transition-colors"
                  >
                    DOSSIER &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
