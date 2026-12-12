import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import AboutSection from "@/components/AboutSection";
import SectionHeader from "@/components/editorial/SectionHeader";
import FilmCatalogueMosaic from "@/components/editorial/FilmCatalogueMosaic";
import BtsExperienceSection from "@/components/editorial/BtsExperienceSection";
import EventProgrammeList from "@/components/editorial/EventProgrammeList";
import EditorialGalleryWall from "@/components/editorial/EditorialGalleryWall";
import CrewPortraitSpread from "@/components/editorial/CrewPortraitSpread";
import JoinCtaBand from "@/components/editorial/JoinCtaBand";
import { CINEMA_EASE, DURATION_REVEAL } from "@/lib/motion";
import {
  coreTeamMembers,
  vitsionBrand,
  vitsionEvents,
  vitsionFilms,
  vitsionGalleryStills,
  vitsionHomeData,
} from "@/lib/vitsionData";

const Index = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Featured events for the editorial timeline (most recent sessions first)
  const programmeEvents = [...vitsionEvents]
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
    .slice(0, 5);

  const featuredCrew = coreTeamMembers.slice(0, 4);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reducedMotion || saveData) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(video);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="relative w-full overflow-x-hidden bg-cinema-canvas text-cinema-ink min-h-screen">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none z-50 opacity-45" />

      {/* ── 1. ASYMMETRIC EDITORIAL HERO ── */}
      <section className="relative min-h-[700px] lg:min-h-[820px] w-full pt-28 md:pt-36 pb-16 lg:pb-24 overflow-hidden flex items-center bg-cinema-canvas">
        {/* Subtle Ambient Purple Glow Behind Right Imagery */}
        <div
          aria-hidden="true"
          className="absolute right-0 top-1/4 w-[580px] h-[580px] rounded-full pointer-events-none blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(124, 58, 237, 0.14) 0%, rgba(91, 33, 182, 0.05) 48%, transparent 74%)",
          }}
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-14 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* LEFT: Labels + Massive Wordmark + Statement */}
            <div className="lg:col-span-6 xl:col-span-6 space-y-7 relative z-20">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DURATION_REVEAL, ease: CINEMA_EASE }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-[1.5px] bg-cinema-gold" />
                  <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-cinema-gold">
                    VIT CHENNAI / FILM &amp; MEDIA COLLECTIVE
                  </p>
                </div>

                <h1 className="font-editorial-display italic font-black uppercase text-[clamp(4.6rem,12vw,9.2rem)] leading-[0.82] tracking-[-0.03em] text-cinema-ink select-none">
                  VITSION
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DURATION_REVEAL, delay: 0.1, ease: CINEMA_EASE }}
                className="space-y-6 max-w-md"
              >
                <p className="font-editorial-serif italic text-xl sm:text-2xl text-cinema-ink/90 leading-snug">
                  Write &bull; Shoot &bull; Edit &bull; Screen
                </p>

                <p className="text-sm sm:text-base text-cinema-muted font-light leading-relaxed">
                  {vitsionBrand.heroSummary}
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <Link to="/films" className="editorial-btn-primary group">
                    <span>EXPLORE OUR WORK</span>
                    <Play className="w-3 h-3 fill-current group-hover:translate-x-1 transition-transform duration-250" />
                  </Link>
                  <Link
                    to="/globus"
                    className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-cinema-muted hover:text-cinema-ink transition-colors duration-250 group"
                  >
                    <span>{vitsionHomeData.eventAnnouncement.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-cinema-violet group-hover:translate-x-1 transition-transform duration-250" />
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* RIGHT: Large Asymmetric Off-Grid Bleed Frame + Vertical Gold Detail */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: CINEMA_EASE }}
              className="lg:col-span-6 xl:col-span-6 relative lg:-mr-20 xl:-mr-28"
            >
              <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden bg-cinema-surface border border-[var(--border-hairline)]">
                {/* Real Theater Atmospheric Video */}
                <video
                  ref={videoRef}
                  loop
                  muted
                  playsInline
                  preload="none"
                  poster="/Gallery/Screening1.webp"
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                >
                  <source src="/Globus/Theaterscreen.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-r from-cinema-canvas/85 via-cinema-purple/15 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-cinema-canvas/80 via-transparent to-black/30" />

                {/* Bottom Caption Inside Frame */}
                <div className="absolute bottom-5 left-6 right-12 flex items-center justify-between text-[10px] font-semibold tracking-[0.26em] uppercase">
                  <span className="text-cinema-gold">SCREENING REEL</span>
                  <span className="text-cinema-ink/80">VIT CHENNAI</span>
                </div>
              </div>

              {/* Vertical Gold Margin Detail */}
              <div
                aria-hidden="true"
                className="hidden lg:flex absolute -left-8 bottom-8 flex-col items-center gap-3 pointer-events-none select-none"
              >
                <span className="w-[1px] h-12 bg-cinema-gold/60" />
                <span className="-rotate-90 origin-center text-[9px] font-semibold tracking-[0.34em] uppercase text-cinema-gold whitespace-nowrap mt-8">
                  VIT CHENNAI
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. MANIFESTO / INTRO ── */}
      <AboutSection />

      {/* ── 3. FEATURED FILMS (Asymmetric Festival Catalogue) ── */}
      <section className="relative w-full py-24 md:py-32 bg-cinema-canvas border-t border-[var(--border-hairline)]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 space-y-12">
          <SectionHeader
            index="01 /"
            label="FEATURED FILMS"
            title="ORIGINAL RELEASES"
            action={{ label: "VIEW ALL FILMS", to: "/films" }}
          />

          <FilmCatalogueMosaic films={vitsionFilms} />
        </div>
      </section>

      {/* ── 4. VITSION EXPERIENCE / BTS ── */}
      <BtsExperienceSection />

      {/* ── 5. EVENTS PROGRAMME ── */}
      <section className="relative w-full py-24 md:py-32 bg-cinema-canvas">
        <div className="max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 space-y-12">
          <SectionHeader
            index="02 /"
            label="EVENTS & SCREENINGS"
            title="SEASON PROGRAMME"
            action={{ label: "ALL SESSIONS", to: "/events" }}
          />

          {/* Flagship Highlight Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 sm:p-8 border border-cinema-violet/45 bg-cinema-purple/10">
            <div className="space-y-2">
              <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
                FLAGSHIP FESTIVAL
              </span>
              <h3 className="font-editorial-display italic font-black uppercase text-3xl sm:text-4xl text-cinema-ink">
                {vitsionHomeData.eventAnnouncement.title}
              </h3>
              <p className="text-sm text-cinema-muted font-light max-w-2xl">
                {vitsionHomeData.eventAnnouncement.description}
              </p>
            </div>
            <Link to="/globus" className="editorial-btn-primary shrink-0 group">
              <span>{vitsionHomeData.eventAnnouncement.buttonText} GLOBUS</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-250" />
            </Link>
          </div>

          <EventProgrammeList events={programmeEvents} />
        </div>
      </section>

      {/* ── 6. SELECTED MOMENTS / GALLERY ── */}
      <section className="relative w-full py-24 md:py-32 bg-cinema-surface/25 border-t border-[var(--border-hairline)]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 space-y-12">
          <SectionHeader
            index="03 /"
            label="SELECTED MOMENTS"
            title="FROM THE ARCHIVE"
            action={{ label: "OPEN CONTACT SHEET", to: "/gallery" }}
          />

          <EditorialGalleryWall stills={vitsionGalleryStills} variant="preview" />
        </div>
      </section>

      {/* ── 7. CREW PREVIEW ── */}
      <section className="relative w-full py-24 md:py-32 bg-cinema-canvas border-t border-[var(--border-hairline)]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 space-y-12">
          <SectionHeader
            index="04 /"
            label="LEADERSHIP & CREW"
            title="THE COLLECTIVE"
            action={{ label: "MEET FULL TEAM", to: "/team" }}
          />

          <CrewPortraitSpread members={featuredCrew} emphasizeFirst showFavoriteFilm={false} />
        </div>
      </section>

      {/* ── 8. JOIN VITSION CTA ── */}
      <JoinCtaBand />
    </div>
  );
};

export default Index;
