import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, ArrowRight, Film, Calendar } from "lucide-react";
import AboutSection from "@/components/AboutSection";
import FilmDetailModal, { type EditorialFilm } from "@/components/editorial/FilmDetailModal";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import {
  CINEMA_EASE,
  DURATION_REVEAL,
  DURATION_SECTION,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import homeData from "@/data/home.json";
import rawFilmsData from "@/data/films.json";

const filmsData = rawFilmsData as { row1: EditorialFilm[]; row2: EditorialFilm[] };
const featuredFilms: EditorialFilm[] = [...filmsData.row1, ...filmsData.row2].slice(0, 4);

const eventPolaroids = [
  {
    src: "/Gallery/Screening1.webp",
    alt: "VITSION Campus Film Screening",
    to: "/events/2025-26",
    rotation: "-rotate-3",
  },
  {
    src: "/Gallery/workshop2.webp",
    alt: "VITSION Filmmaking Workshop",
    to: "/events/2025-26",
    rotation: "rotate-2",
  },
  {
    src: homeData.eventAnnouncement.backgroundImage,
    alt: "VITSION Movie Makers Club Team & Event",
    to: "/gallery",
    rotation: "-rotate-2",
  },
];

const Index = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [selectedFilm, setSelectedFilm] = useState<EditorialFilm | null>(null);
  const upcomingImages = homeData.upcomingMovie.images || [];
  const upcomingPoster = upcomingImages[0] || "";

  // Pause hero background video when off-screen; respect reduced-motion and saveData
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
    <div className="relative w-full overflow-x-hidden bg-[#0A0A0A] text-[#F2EEE8] min-h-screen">
      {/* Left Vertical Kodak Film-Strip Rail (Desktop) */}
      <aside
        aria-hidden="true"
        className="hidden md:flex absolute inset-y-0 left-0 w-11 z-30 pointer-events-none flex-col justify-between items-center py-20 kodak-strip-rail"
      >
        <div className="absolute inset-y-0 left-2 w-2 kodak-sprockets opacity-85" />
        <div className="absolute inset-y-0 right-1.5 w-2 kodak-sprockets opacity-40" />
        <span className="-rotate-90 text-[9px] font-semibold tracking-[0.35em] text-[#cbbba0]/45 whitespace-nowrap uppercase mt-20">
          KODAK 400
        </span>
        <span className="-rotate-90 text-[9px] font-semibold tracking-[0.35em] text-[#cbbba0]/40 whitespace-nowrap uppercase">
          VITSION 35MM
        </span>
        <span className="-rotate-90 text-[9px] font-semibold tracking-[0.35em] text-[#cbbba0]/45 whitespace-nowrap uppercase mb-16">
          KODAK 400
        </span>
      </aside>

      {/* Main Content Offset to Respect Left Film-Strip Rail */}
      <div className="md:pl-11">
        {/* ── 1. HERO SECTION ── */}
        <section className="relative min-h-[640px] h-[92vh] max-h-[920px] w-full overflow-hidden flex items-center bg-[#0A0A0A]">
          {/* Existing Theater Background Video */}
          <video
            ref={videoRef}
            loop
            muted
            playsInline
            preload="none"
            className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105 z-0"
          >
            <source src="/Globus/Theaterscreen.mp4" type="video/mp4" />
          </video>

          {/* Editorial Cinema Lighting & Vignette Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/35 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-black/70 z-10" />
          <div
            className="absolute -right-24 top-1/4 w-[480px] h-[480px] rounded-full pointer-events-none z-10 opacity-30 blur-[120px]"
            style={{ background: "radial-gradient(circle, #c87a32 0%, #8a1f1f 45%, transparent 75%)" }}
          />
          <div className="absolute inset-0 film-grain-overlay pointer-events-none z-10 opacity-60" />

          {/* Hero Foreground Copy: Simple 3-step stagger */}
          <div className="relative z-20 w-full max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20 pt-24 pb-12">
            <div className="max-w-xl space-y-5">
              {/* Step 1: Main Title */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DURATION_REVEAL, ease: CINEMA_EASE }}
                className="space-y-4"
              >
                <p className="text-[11px] font-semibold tracking-[0.34em] uppercase text-white/75">
                  THE FILM CLUB OF VIT CHENNAI
                </p>

                <div className="relative inline-block">
                  <h1 className="font-editorial-display italic font-black uppercase text-[clamp(4.2rem,10vw,7.4rem)] leading-[0.86] tracking-[-0.02em] text-[#F2EEE8] select-none">
                    VITSION
                  </h1>
                  <svg
                    viewBox="0 0 320 22"
                    fill="none"
                    aria-hidden="true"
                    className="w-[78%] h-4 -mt-1 ml-6"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M4 15C72 9 185 4 316 7C262 11 140 15 18 19"
                      stroke="#B92A2A"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </motion.div>

              {/* Step 2: Supporting Text */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DURATION_REVEAL, delay: 0.1, ease: CINEMA_EASE }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium tracking-[0.28em] uppercase text-white/80 pt-1">
                  <span>WRITE</span>
                  <span className="text-white/30">/</span>
                  <span>SHOOT</span>
                  <span className="text-white/30">/</span>
                  <span>EDIT</span>
                  <span className="text-white/30">/</span>
                  <span>SCREEN</span>
                </div>

                <p className="text-sm sm:text-base text-[#B5AFA6] leading-relaxed font-light max-w-md">
                  VITSION Movie Makers Club is VIT Chennai&apos;s official filmmaking community, uniting students to
                  create films through storytelling, workshops, collaboration, and campus cinema culture.
                </p>
              </motion.div>

              {/* Step 3: CTA */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: DURATION_REVEAL, delay: 0.18, ease: CINEMA_EASE }}
                className="pt-2"
              >
                <Link
                  to="/films"
                  className="inline-flex items-center gap-3 px-6 py-3 border border-white/30 bg-black/55 hover:border-[#B92A2A] hover:bg-[#B92A2A]/15 text-white text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors duration-250 ease-cinema group"
                >
                  <span>EXPLORE OUR WORK</span>
                  <Play className="w-3 h-3 fill-white text-white group-hover:text-[#B92A2A] group-hover:fill-[#B92A2A] group-hover:translate-x-1 transition-all duration-250 ease-cinema" />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── 2. ABOUT SECTION ── */}
        <AboutSection />

        {/* ── 3. FEATURED WORK SECTION (Real films.json + home.json upcoming) ── */}
        <section className="relative w-full bg-[#0A0A0A] py-14 md:py-16 overflow-hidden">
          <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-55" />

          <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20">
            {/* Header Row */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: DURATION_REVEAL, ease: CINEMA_EASE }}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-[2px] bg-[#B92A2A]" />
                <h2 className="text-xs font-semibold tracking-[0.26em] uppercase text-white/85">
                  FEATURED WORK
                </h2>
              </div>

              <Link
                to="/films"
                className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-white/75 hover:text-white transition-colors duration-250 group"
              >
                <span>VIEW ALL PROJECTS</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-250 ease-cinema text-white/75 group-hover:text-[#B92A2A]" />
              </Link>
            </motion.div>

            {/* 4 Horizontal Film Cards (Real Data from src/data/films.json) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredFilms.map((film, idx) => (
                <motion.button
                  key={film.title}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: DURATION_REVEAL,
                    delay: idx * 0.08,
                    ease: CINEMA_EASE,
                  }}
                  onClick={() => setSelectedFilm(film)}
                  className="group relative aspect-[16/10] w-full overflow-hidden bg-[#141414] border border-white/10 hover:border-[#B92A2A]/70 transition-colors duration-300 ease-cinema text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B92A2A]"
                >
                  <img
                    src={film.poster}
                    alt={film.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-450 ease-cinema group-hover:scale-[1.03] brightness-80"
                  />
                  {/* Moody Cinematic Gradient (slightly stronger on hover) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/25 opacity-85 group-hover:opacity-100 transition-opacity duration-300 ease-cinema" />

                  <div className="relative z-10 h-full w-full p-4 flex items-end justify-between gap-3">
                    <div className="min-w-0 transition-transform duration-300 ease-cinema group-hover:-translate-y-[3px]">
                      <h3 className="font-editorial-serif italic text-xl md:text-[1.35rem] leading-tight text-white truncate drop-shadow">
                        {film.title}
                      </h3>
                      <p className="text-[9px] font-semibold tracking-[0.22em] uppercase text-white/65 mt-1 truncate">
                        SHORT FILM · {film.director.trim()}
                      </p>
                    </div>

                    <span className="w-8 h-8 rounded-full border border-white/45 bg-black/40 group-hover:border-[#B92A2A] group-hover:bg-[#B92A2A] flex items-center justify-center shrink-0 transition-colors duration-250">
                      <Play className="w-3 h-3 fill-white text-white ml-0.5" />
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Upcoming Project Bar (Preserves src/data/home.json upcomingMovie) */}
            {upcomingPoster && (
              <RevealSection delay={0.1}>
                <Link
                  to="/films"
                  className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-white/10 bg-[#141414]/90 hover:border-[#B92A2A]/50 transition-colors duration-250 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 overflow-hidden border border-white/15 shrink-0">
                      <img
                        src={upcomingPoster}
                        alt="Upcoming Film"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
                      />
                    </div>
                    <div>
                      <span className="inline-block text-[10px] font-semibold tracking-[0.24em] uppercase text-[#B92A2A]">
                        UPCOMING FILM
                      </span>
                      <p className="font-editorial-serif text-lg text-white leading-snug">
                        Coming SOON !!
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-white/70 group-hover:text-white transition-colors duration-250">
                    <Film className="w-3.5 h-3.5 text-[#B92A2A]" />
                    <span>SEE FILMS</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-250 ease-cinema" />
                  </span>
                </Link>
              </RevealSection>
            )}
          </div>
        </section>

        {/* ── 4. EVENTS & SCREENINGS SECTION (Real home.json Globus '26 + Gallery Polaroids) ── */}
        <section className="relative w-full bg-[#0A0A0A] border-t border-white/10 overflow-hidden">
          {/* Crimson Darkroom Glow on Left */}
          <div
            className="absolute inset-y-0 left-0 w-full md:w-1/2 pointer-events-none opacity-65"
            style={{
              background:
                "radial-gradient(circle at 18% 55%, rgba(165, 22, 22, 0.45) 0%, rgba(75, 10, 10, 0.2) 40%, transparent 72%)",
            }}
          />
          <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-70" />

          <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20 py-14 md:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left: Atmospheric Red-Lit Cinema Frame */}
              <RevealSection className="hidden lg:block lg:col-span-3" duration={DURATION_SECTION}>
                <div className="relative h-48 overflow-hidden border border-white/10 bg-[#1a0505]">
                  <img
                    src="/Gallery/Screening1.webp"
                    alt="VITSION Screening Atmosphere"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale contrast-125 opacity-45 mix-blend-luminosity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#6b0c0c]/80 via-[#a11616]/35 to-black/70" />
                </div>
              </RevealSection>

              {/* Center: Events & Screenings + Globus '26 Real Copy */}
              <RevealSection
                className="lg:col-span-4 space-y-4 text-left"
                delay={0.08}
                duration={DURATION_SECTION}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-[2px] bg-[#B92A2A]" />
                  <h2 className="text-xs font-semibold tracking-[0.26em] uppercase text-white/85">
                    EVENTS &amp; SCREENINGS
                  </h2>
                </div>

                <p className="text-sm text-[#B5AFA6] leading-relaxed font-light">
                  <span className="text-white font-medium">{homeData.eventAnnouncement.title}</span> —{" "}
                  {homeData.eventAnnouncement.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    to={homeData.eventAnnouncement.buttonLink}
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-white/30 bg-black/50 hover:border-[#B92A2A] hover:bg-[#B92A2A]/15 text-white text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-250 ease-cinema group"
                  >
                    <span>{homeData.eventAnnouncement.buttonText}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-250 ease-cinema" />
                  </Link>

                  <Link
                    to="/events"
                    className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors duration-250"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#B92A2A]" />
                    <span>ALL EVENTS</span>
                  </Link>
                </div>
              </RevealSection>

              {/* Right: 3 Taped Polaroid Photos Using Real Club Assets */}
              <div className="lg:col-span-5 grid grid-cols-3 gap-4 sm:gap-5 items-center pt-2">
                {eventPolaroids.map((photo, idx) => (
                  <motion.div
                    key={photo.src}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: DURATION_REVEAL,
                      delay: idx * 0.08,
                      ease: CINEMA_EASE,
                    }}
                  >
                    <Link
                      to={photo.to}
                      className={`group block relative bg-[#eae5dc] p-1.5 sm:p-2 pb-4 sm:pb-5 shadow-[0_18px_35px_rgba(0,0,0,0.75)] ${photo.rotation}`}
                    >
                      {/* Top Masking Tape */}
                      <span className="paper-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-10 h-4 z-20" />
                      <div className="aspect-[4/3] w-full overflow-hidden bg-black">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-450 ease-cinema group-hover:scale-[1.02]"
                        />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Film Detail Modal (Shared across Index & Films) */}
      <FilmDetailModal
        film={selectedFilm}
        onClose={() => setSelectedFilm(null)}
        showAllFilmsLink
      />
    </div>
  );
};

export default Index;
