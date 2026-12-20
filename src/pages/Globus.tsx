import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import GlobusFooter from "@/components/GlobusFooter";
import SectionHeader from "@/components/editorial/SectionHeader";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import { CINEMA_EASE, DURATION_REVEAL, VIEWPORT_ONCE } from "@/lib/motion";

const tracks = [
  {
    code: "01",
    title: "Create",
    path: "/online-events",
    description:
      "Join interactively from anywhere in the world with our virtual event platform",
  },
  {
    code: "02",
    title: "Compete",
    path: "/main-events",
    description:
      "Experience our flagship collaborative sessions and global networking gatherings",
  },
  {
    code: "03",
    title: "Conquer",
    path: "/workshop",
    description:
      "Enhance your professional skills with our exclusive hands on learning session",
  },
];

const Globus = () => {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen w-full bg-cinema-canvas text-cinema-ink relative overflow-x-hidden flex flex-col">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none z-50 opacity-45" />

      {/* LAYERED POSTER FESTIVAL HERO (100dvh) */}
      <div className="relative w-full h-[100dvh] min-h-[660px] flex flex-col justify-between px-6 md:px-14 lg:px-20 pt-24 pb-10 overflow-hidden select-none">
        <img
          src="/Globus/hero_tv_man.webp"
          alt="Globus '26 Annual Film Festival"
          className="absolute inset-0 w-full h-full object-cover opacity-50 scale-105 z-0"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cinema-canvas/85 via-cinema-canvas/35 to-cinema-canvas z-10 pointer-events-none" />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] max-w-[760px] h-[60vh] rounded-full pointer-events-none blur-[140px] z-10"
          style={{
            background:
              "radial-gradient(circle, rgba(124, 58, 237, 0.2) 0%, rgba(91, 33, 182, 0.08) 48%, transparent 74%)",
          }}
        />

        {/* Colossal Edge-Cropped GLOBUS Title */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none z-20"
        >
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: CINEMA_EASE }}
            className="font-editorial-display italic font-black uppercase text-[23vw] leading-[0.8] tracking-[-0.04em] text-cinema-ink/95 whitespace-nowrap"
          >
            GLOBUS
          </motion.span>
        </div>

        {/* Top Floating Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION_REVEAL, ease: CINEMA_EASE }}
          className="relative z-30 flex items-center gap-3"
        >
          <span className="w-5 h-[1.5px] bg-cinema-gold" />
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
            VITSION ANNUAL FESTIVAL &bull; EDITION &apos;26
          </span>
        </motion.div>

        <h1 className="sr-only">GLOBUS &apos;26 — VITSION Annual Film Festival</h1>

        {/* Bottom Floating Meta */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION_REVEAL, delay: 0.12, ease: CINEMA_EASE }}
          className="relative z-30 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
        >
          <p className="max-w-sm text-xs sm:text-sm text-cinema-ink/85 font-light leading-relaxed">
            The ultimate convergence of cinematic art and student creativity.
          </p>

          <a
            href="#tracks"
            className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-cinema-gold hover:text-cinema-ink transition-colors group"
          >
            <span>ENTER TRACKS</span>
            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform duration-250" />
          </a>
        </motion.div>
      </div>

      {/* TRACKS AS FULL-WIDTH EDITORIAL INDEX STRIPS */}
      <div
        id="tracks"
        className="relative z-10 w-full py-28 md:py-36 border-t border-[var(--border-hairline)] bg-cinema-surface/35"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 lg:px-20 space-y-14">
          <SectionHeader index="01 /" label="FESTIVAL TRACKS" title="THREE PILLARS" />

          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {tracks.map((track, idx) => (
              <motion.button
                key={track.path}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: DURATION_REVEAL,
                  delay: idx * 0.08,
                  ease: CINEMA_EASE,
                }}
                onClick={() => navigate(track.path)}
                className="group w-full text-left grid grid-cols-1 md:grid-cols-12 items-center gap-6 py-10 px-3 sm:px-6 hover:bg-cinema-purple/20 transition-colors duration-300 ease-cinema"
              >
                <div className="md:col-span-2">
                  <span className="font-editorial-display italic font-black text-6xl text-cinema-gold/90 leading-none">
                    {track.code}
                  </span>
                </div>

                <div className="md:col-span-4">
                  <h2 className="font-editorial-display italic font-black uppercase text-5xl sm:text-6xl leading-[0.86] text-cinema-ink group-hover:translate-x-1.5 transition-transform duration-300 ease-cinema">
                    {track.title}
                  </h2>
                </div>

                <div className="md:col-span-4">
                  <p className="text-sm text-cinema-muted font-light leading-relaxed">
                    {track.description}
                  </p>
                </div>

                <div className="md:col-span-2 flex md:justify-end">
                  <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-cinema-gold group-hover:text-cinema-ink transition-colors duration-250">
                    <span>ENTER</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-250" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* SPONSORS & PARTNERS UNBOXED ARCHITECTURAL DISPLAY */}
      <div
        id="sponsors"
        className="relative z-10 w-full py-28 md:py-36 border-t border-[var(--border-hairline)] bg-cinema-canvas overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: "url('/Globus/logo background.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-14 lg:px-20 space-y-20">
          <SectionHeader index="02 /" label="PARTNERS & PATRONS" title="FESTIVAL SPONSORS" />

          <RevealSection className="space-y-8">
            <span className="block text-[10px] font-semibold tracking-[0.3em] uppercase text-cinema-gold">
              TITLE SPONSORS
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {[
                { src: "/Globus/t1.png", alt: "Title Sponsor 1" },
                { src: "/Globus/t2.webp", alt: "Title Sponsor 2" },
              ].map((logo) => (
                <div
                  key={logo.src}
                  className="py-12 px-8 flex items-center justify-center min-h-[210px] group"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-40 w-auto object-contain transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
                  />
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection delay={0.08} className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-4">
            <div className="space-y-6 pb-8 border-b border-[var(--border-hairline)]">
              <span className="block text-[10px] font-semibold tracking-[0.3em] uppercase text-cinema-gold">
                GOLD SPONSOR
              </span>
              <div className="py-6 flex items-center justify-center min-h-[180px] group">
                <img
                  src="/Globus/s2.png"
                  alt="Gold Sponsor"
                  loading="lazy"
                  decoding="async"
                  className="max-h-36 w-auto object-contain transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="space-y-6 pb-8 border-b border-[var(--border-hairline)]">
              <span className="block text-[10px] font-semibold tracking-[0.3em] uppercase text-cinema-muted">
                SILVER SPONSOR
              </span>
              <div className="py-6 flex items-center justify-center min-h-[180px] group">
                <img
                  src="/Globus/s1.png"
                  alt="Silver Sponsor"
                  loading="lazy"
                  decoding="async"
                  className="max-h-32 w-auto object-contain transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </RevealSection>
        </div>
      </div>

      <GlobusFooter />
    </section>
  );
};

export default Globus;
