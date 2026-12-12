import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PosterHeroScene from "@/components/editorial/PosterHeroScene";
import AboutSection from "@/components/AboutSection";
import SectionHeader from "@/components/editorial/SectionHeader";
import FilmCatalogueMosaic from "@/components/editorial/FilmCatalogueMosaic";
import BtsExperienceSection from "@/components/editorial/BtsExperienceSection";
import EventProgrammeList from "@/components/editorial/EventProgrammeList";
import EditorialGalleryWall from "@/components/editorial/EditorialGalleryWall";
import CrewPortraitSpread from "@/components/editorial/CrewPortraitSpread";
import TypographyBreakScene from "@/components/editorial/TypographyBreakScene";
import JoinCtaBand from "@/components/editorial/JoinCtaBand";
import {
  coreTeamMembers,
  facultyCoordinator,
  vitsionEvents,
  vitsionFilms,
  vitsionGalleryStills,
  vitsionHomeData,
} from "@/lib/vitsionData";

const Index = () => {
  const programmeEvents = [...vitsionEvents]
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
    .slice(0, 6);

  const upcomingPoster = vitsionHomeData.upcomingMovie.images?.[0] || "";
  const fullCrewCredits = [facultyCoordinator, ...coreTeamMembers];

  return (
    <div className="relative w-full overflow-x-hidden bg-cinema-canvas text-cinema-ink min-h-screen">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none z-50 opacity-45" />

      {/* HERO: Full-Bleed Layered Poster Composition */}
      <PosterHeroScene />

      {/* SECTION 01: Manifesto */}
      <AboutSection />

      {/* SECTION 02: Asymmetric Film Showcase Scenes */}
      <section className="relative w-full py-28 md:py-36 bg-cinema-canvas border-t border-[var(--border-hairline)]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 lg:px-20 space-y-20">
          <SectionHeader
            index="02 /"
            label="FILM SHOWCASE"
            title="ORIGINAL RELEASES"
            action={{ label: "OPEN FILM ARCHIVE", to: "/films" }}
          />

          <FilmCatalogueMosaic films={vitsionFilms} />

          {/* Minimal Open Upcoming Production Line */}
          {upcomingPoster && (
            <Link
              to="/films"
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 py-8 border-y border-[var(--border-hairline)] hover:bg-cinema-purple/12 px-2 sm:px-6 transition-colors duration-300"
            >
              <div className="flex items-center gap-6">
                <div className="w-20 aspect-[4/3] overflow-hidden border border-[var(--border-hairline)] bg-cinema-surface shrink-0">
                  <img
                    src={upcomingPoster}
                    alt="Upcoming Film"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
                  />
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
                    NEXT CAMPUS PREMIERE
                  </span>
                  <span className="font-editorial-display italic font-black uppercase text-3xl sm:text-4xl text-cinema-ink">
                    COMING SOON !!
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.26em] uppercase text-cinema-gold group-hover:text-cinema-ink transition-colors">
                <span>VIEW PRODUCTION SLATE</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-250" />
              </span>
            </Link>
          )}
        </div>
      </section>

      {/* SECTION 03: Behind The Frame (Exploded Contact Sheet) */}
      <BtsExperienceSection />

      {/* SECTION 04: Giant Events Programme Board */}
      <section className="relative w-full py-28 md:py-36 bg-cinema-canvas">
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 lg:px-20 space-y-16">
          <SectionHeader
            index="04 /"
            label="PROGRAMME BOARD"
            title="EVENTS & SCREENINGS"
            action={{ label: "ALL SESSIONS", to: "/events" }}
          />

          {/* Flagship Festival Open Row */}
          <Link
            to="/globus"
            className="group py-8 px-2 sm:px-6 border-t border-cinema-gold/40 bg-cinema-purple/10 hover:bg-cinema-purple/22 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors duration-300"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10">
              <div className="flex items-center gap-4 shrink-0">
                <span className="text-sm font-semibold tracking-[0.22em] text-cinema-gold">
                  FESTIVAL
                </span>
                <span className="w-10 h-[1px] bg-cinema-gold/60" />
              </div>
              <div>
                <h3 className="font-editorial-display italic font-black uppercase text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.86] text-cinema-ink">
                  {vitsionHomeData.eventAnnouncement.title}
                </h3>
                <p className="text-xs sm:text-sm text-cinema-muted font-light mt-1 max-w-xl">
                  {vitsionHomeData.eventAnnouncement.description}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.26em] uppercase text-cinema-gold shrink-0">
              <span>{vitsionHomeData.eventAnnouncement.buttonText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-250" />
            </span>
          </Link>

          <EventProgrammeList events={programmeEvents} />
        </div>
      </section>

      {/* SECTION 05: Gallery Moment ("Photo Explosion") */}
      <section className="relative w-full py-28 md:py-36 bg-cinema-surface/20 border-t border-[var(--border-hairline)]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 lg:px-20 space-y-16">
          <SectionHeader
            index="05 /"
            label="STILLS ARCHIVE"
            title="CAPTURED MOMENTS"
            action={{ label: "FULL GALLERY", to: "/gallery" }}
          />

          <EditorialGalleryWall stills={vitsionGalleryStills} variant="preview" />
        </div>
      </section>

      {/* SECTION 06: Team Film Credit Sequence */}
      <section className="relative w-full py-28 md:py-36 bg-cinema-canvas border-t border-[var(--border-hairline)]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 lg:px-20 space-y-16">
          <SectionHeader
            index="06 /"
            label="END CREDITS"
            title="THE COLLECTIVE"
            action={{ label: "TEAM MONOGRAPH", to: "/team" }}
          />

          <CrewPortraitSpread members={fullCrewCredits} showFavoriteFilm />
        </div>
      </section>

      {/* SECTION 07: Full-Viewport Typography Visual Reset */}
      <TypographyBreakScene />

      {/* SECTION 08: Full-Screen Join CTA */}
      <JoinCtaBand />
    </div>
  );
};

export default Index;
