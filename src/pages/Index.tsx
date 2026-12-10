import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, ArrowRight, X, Film, Calendar } from "lucide-react";
import AboutSection from "@/components/AboutSection";
import homeData from "@/data/home.json";
import rawFilmsData from "@/data/films.json";

type FilmItem = {
  title: string;
  desc: string;
  poster: string;
  director: string;
  link: string;
};

const filmsData = rawFilmsData as { row1: FilmItem[]; row2: FilmItem[] };
const featuredFilms: FilmItem[] = [...filmsData.row1, ...filmsData.row2].slice(0, 4);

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
  const [selectedFilm, setSelectedFilm] = useState<FilmItem | null>(null);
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

  // Close film preview modal on Escape
  useEffect(() => {
    if (!selectedFilm) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedFilm(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedFilm]);

  const openFilmUrl = (rawLink: string) => {
    const raw = rawLink.trim();
    const url = /^https?:\/\//i.test(raw) ? raw : `https://${raw.replace(/^\/+/, "")}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative w-full overflow-x-hidden bg-[#080808] text-white min-h-screen">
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
        <section className="relative min-h-[640px] h-[92vh] max-h-[920px] w-full overflow-hidden flex items-center bg-[#080808]">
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
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/80 to-[#080808]/35 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/70 z-10" />
          <div
            className="absolute -right-24 top-1/4 w-[480px] h-[480px] rounded-full pointer-events-none z-10 opacity-30 blur-[120px]"
            style={{ background: "radial-gradient(circle, #c87a32 0%, #8a1f1f 45%, transparent 75%)" }}
          />
          <div className="absolute inset-0 film-grain-overlay pointer-events-none z-10 opacity-60" />

          {/* Hero Foreground Copy */}
          <div className="relative z-20 w-full max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20 pt-24 pb-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="max-w-xl space-y-5"
            >
              <p className="text-[11px] font-semibold tracking-[0.34em] uppercase text-white/75">
                THE FILM CLUB OF VIT CHENNAI
              </p>

              {/* Massive Condensed Italic Wordmark + Red Brush Underline */}
              <div className="relative inline-block">
                <h1 className="font-editorial-display italic font-black uppercase text-[clamp(4.2rem,10vw,7.4rem)] leading-[0.86] tracking-[-0.02em] text-[#f2eee7] select-none">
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
                    stroke="#d92b2b"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Discipline Strip */}
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium tracking-[0.28em] uppercase text-white/80 pt-1">
                <span>WRITE</span>
                <span className="text-white/30">/</span>
                <span>SHOOT</span>
                <span className="text-white/30">/</span>
                <span>EDIT</span>
                <span className="text-white/30">/</span>
                <span>SCREEN</span>
              </div>

              {/* Real Hero Description from Existing Codebase */}
              <p className="text-sm sm:text-base text-[#cfcac3] leading-relaxed font-light max-w-md">
                VITSION Movie Makers Club is VIT Chennai&apos;s official filmmaking community, uniting students to
                create films through storytelling, workshops, collaboration, and campus cinema culture.
              </p>

              {/* Primary CTA */}
              <div className="pt-2">
                <Link
                  to="/films"
                  className="inline-flex items-center gap-3 px-6 py-3 border border-white/30 bg-black/55 hover:border-[#d92b2b] hover:bg-[#d92b2b]/15 text-white text-[11px] font-semibold uppercase tracking-[0.24em] transition-all duration-200 group"
                >
                  <span>EXPLORE OUR WORK</span>
                  <Play className="w-3 h-3 fill-white text-white group-hover:text-[#d92b2b] group-hover:fill-[#d92b2b] transition-colors" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── 2. ABOUT SECTION ── */}
        <AboutSection />

        {/* ── 3. FEATURED WORK SECTION (Real films.json + home.json upcoming) ── */}
        <section className="relative w-full bg-[#090909] py-14 md:py-16 overflow-hidden">
          <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-55" />

          <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20">
            {/* Header Row */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-[2px] bg-[#d92b2b]" />
                <h2 className="text-xs font-semibold tracking-[0.26em] uppercase text-white/85">
                  FEATURED WORK
                </h2>
              </div>

              <Link
                to="/films"
                className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-white/75 hover:text-white transition-colors group"
              >
                <span>VIEW ALL PROJECTS</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-white/75 group-hover:text-[#d92b2b]" />
              </Link>
            </div>

            {/* 4 Horizontal Film Cards (Real Data from src/data/films.json) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredFilms.map((film) => (
                <button
                  key={film.title}
                  type="button"
                  onClick={() => setSelectedFilm(film)}
                  className="group relative aspect-[16/10] w-full overflow-hidden bg-[#141414] border border-white/10 hover:border-[#d92b2b]/70 transition-all duration-300 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d92b2b]"
                >
                  <img
                    src={film.poster}
                    alt={film.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 brightness-75 group-hover:brightness-90"
                  />
                  {/* Moody Cinematic Gradient for Typography Legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/25" />

                  <div className="relative z-10 h-full w-full p-4 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-editorial-serif italic text-xl md:text-[1.35rem] leading-tight text-white truncate drop-shadow">
                        {film.title}
                      </h3>
                      <p className="text-[9px] font-semibold tracking-[0.22em] uppercase text-white/65 mt-1 truncate">
                        SHORT FILM · {film.director.trim()}
                      </p>
                    </div>

                    <span className="w-8 h-8 rounded-full border border-white/45 bg-black/40 group-hover:border-[#d92b2b] group-hover:bg-[#d92b2b] flex items-center justify-center shrink-0 transition-colors duration-200">
                      <Play className="w-3 h-3 fill-white text-white ml-0.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Upcoming Project Bar (Preserves src/data/home.json upcomingMovie) */}
            {upcomingPoster && (
              <Link
                to="/films"
                className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-white/10 bg-[#111010]/90 hover:border-[#d92b2b]/50 transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={upcomingPoster}
                    alt="Upcoming Film"
                    loading="lazy"
                    decoding="async"
                    className="w-14 h-14 object-cover border border-white/15 shrink-0"
                  />
                  <div>
                    <span className="inline-block text-[10px] font-semibold tracking-[0.24em] uppercase text-[#d92b2b]">
                      UPCOMING FILM
                    </span>
                    <p className="font-editorial-serif text-lg text-white leading-snug">
                      Coming SOON !!
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-white/70 group-hover:text-white">
                  <Film className="w-3.5 h-3.5 text-[#d92b2b]" />
                  <span>SEE FILMS</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            )}
          </div>
        </section>

        {/* ── 4. EVENTS & SCREENINGS SECTION (Real home.json Globus '26 + Gallery Polaroids) ── */}
        <section className="relative w-full bg-[#0c0808] border-t border-white/10 overflow-hidden">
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
              <div className="hidden lg:block lg:col-span-3">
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
              </div>

              {/* Center: Events & Screenings + Globus '26 Real Copy */}
              <div className="lg:col-span-4 space-y-4 text-left">
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-[2px] bg-[#d92b2b]" />
                  <h2 className="text-xs font-semibold tracking-[0.26em] uppercase text-white/85">
                    EVENTS &amp; SCREENINGS
                  </h2>
                </div>

                <p className="text-sm text-[#cfcac3] leading-relaxed font-light">
                  <span className="text-white font-medium">{homeData.eventAnnouncement.title}</span> —{" "}
                  {homeData.eventAnnouncement.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    to={homeData.eventAnnouncement.buttonLink}
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-white/30 bg-black/50 hover:border-[#d92b2b] hover:bg-[#d92b2b]/15 text-white text-[11px] font-semibold uppercase tracking-[0.22em] transition-all duration-200"
                  >
                    <span>{homeData.eventAnnouncement.buttonText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    to="/events"
                    className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#d92b2b]" />
                    <span>ALL EVENTS</span>
                  </Link>
                </div>
              </div>

              {/* Right: 3 Taped Polaroid Photos Using Real Club Assets */}
              <div className="lg:col-span-5 grid grid-cols-3 gap-4 sm:gap-5 items-center pt-2">
                {eventPolaroids.map((photo) => (
                  <Link
                    key={photo.src}
                    to={photo.to}
                    className={`group relative bg-[#eae5dc] p-1.5 sm:p-2 pb-4 sm:pb-5 shadow-[0_18px_35px_rgba(0,0,0,0.75)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1.5 ${photo.rotation}`}
                  >
                    {/* Top Masking Tape */}
                    <span className="paper-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-10 h-4 z-20" />
                    <div className="aspect-[4/3] w-full overflow-hidden bg-black">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Film Detail Modal (Preserves Films.tsx modal + YouTube watch behavior) */}
      {selectedFilm && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setSelectedFilm(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-[#121212] border border-white/15 rounded-xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
          >
            <div className="bg-black flex items-center justify-center max-h-[55vh] md:max-h-[80vh]">
              <img
                src={selectedFilm.poster}
                alt={selectedFilm.title}
                className="w-full h-full object-contain max-h-[55vh] md:max-h-[80vh]"
              />
            </div>

            <div className="p-6 md:p-8 flex flex-col justify-center gap-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#d92b2b] mb-1">
                  SHORT FILM
                </p>
                <h3 className="font-editorial-serif text-2xl md:text-3xl font-semibold text-white">
                  {selectedFilm.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.18em] text-white/60 mt-1.5">
                  Director: {selectedFilm.director.trim()}
                </p>
              </div>

              <p className="text-sm text-[#cfcac3] leading-relaxed font-light">
                {selectedFilm.desc}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openFilmUrl(selectedFilm.link)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#d92b2b] hover:bg-[#b92020] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch Now</span>
                </button>
                <Link
                  to="/films"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-white/25 hover:border-white text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  <span>All Films</span>
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedFilm(null)}
              aria-label="Close modal"
              className="absolute top-3 right-3 p-2 rounded-full bg-black/70 hover:bg-black text-white border border-white/15 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
